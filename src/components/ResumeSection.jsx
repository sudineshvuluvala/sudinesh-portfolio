import { useEffect, useState } from 'react';
import profile from '../data/profile.js';

export default function ResumeSection() {
  const [previewDoc, setPreviewDoc] = useState(''); // '' | 'resume' | 'cv'

  useEffect(() => {
    if (!previewDoc) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setPreviewDoc('');
    };
    const priorOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = priorOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [previewDoc]);

  const activeUrl = previewDoc === 'cv' ? profile.cv : profile.resume;
  const activeFilename =
    previewDoc === 'cv'
      ? 'Sudinesh_Reddy_Vuluvala_CV.pdf'
      : 'Sudinesh_Reddy_Vuluvala_Resume.pdf';

  return (
    <section id="resume" className="section-padding section-alt">
      <div className="container">
        <div className="tactical-panel resume-banner">
          <span className="hud-bracket tl" aria-hidden="true" />
          <span className="hud-bracket br" aria-hidden="true" />
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <span className="eyebrow">Resume &amp; Curriculum Vitae</span>
              <h2 className="mt-2 mb-2">Download or preview my Resume &amp; CV</h2>
              <p className="mb-0">
                Choose the concise Resume for quick recruiter review or the full Curriculum
                Vitae covering all 8 GitHub projects, 5 internships, and 13 credentials.
              </p>
            </div>
            <div className="col-lg-5 d-flex flex-wrap justify-content-lg-end gap-2">
              <button
                type="button"
                className="btn btn-outline-light btn-sm"
                onClick={() => setPreviewDoc('resume')}
              >
                <i className="bi bi-eye me-1" aria-hidden="true" />
                Preview Resume
              </button>
              <a
                href={profile.resume}
                download="Sudinesh_Reddy_Vuluvala_Resume.pdf"
                className="btn btn-accent btn-sm"
              >
                <i className="bi bi-download me-1" aria-hidden="true" />
                Download Resume
              </a>
              <button
                type="button"
                className="btn btn-outline-light btn-sm"
                onClick={() => setPreviewDoc('cv')}
              >
                <i className="bi bi-file-earmark-text me-1" aria-hidden="true" />
                Preview Full CV
              </button>
              <a
                href={profile.cv}
                download="Sudinesh_Reddy_Vuluvala_CV.pdf"
                className="btn btn-outline-light btn-sm"
              >
                <i className="bi bi-download me-1" aria-hidden="true" />
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>

      {previewDoc && (
        <div
          className="modal-backdrop-custom"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setPreviewDoc('');
          }}
        >
          <section
            className="modal-panel modal-panel-wide"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
          >
            <div className="modal-panel-header">
              <div>
                <span className="eyebrow">
                  {previewDoc === 'cv' ? 'Curriculum Vitae' : 'Resume'}
                </span>
                <h2 id="resume-modal-title" className="mt-2 mb-0">
                  Sudinesh Reddy Vuluvala — {previewDoc === 'cv' ? 'Full CV' : 'Resume'}
                </h2>
              </div>

              <div className="d-flex align-items-center gap-2">
                <div className="view-switch-group" role="group" aria-label="Document type">
                  <button
                    type="button"
                    className={`view-switch-btn ${previewDoc === 'resume' ? 'active' : ''}`}
                    onClick={() => setPreviewDoc('resume')}
                  >
                    Resume
                  </button>
                  <button
                    type="button"
                    className={`view-switch-btn ${previewDoc === 'cv' ? 'active' : ''}`}
                    onClick={() => setPreviewDoc('cv')}
                  >
                    Full CV
                  </button>
                </div>

                <button
                  type="button"
                  className="modal-close-btn"
                  aria-label="Close document preview"
                  onClick={() => setPreviewDoc('')}
                >
                  <i className="bi bi-x-lg" />
                </button>
              </div>
            </div>

            <div className="resume-iframe-wrap">
              <iframe
                key={activeUrl}
                src={activeUrl}
                title={`Sudinesh Reddy Vuluvala ${previewDoc === 'cv' ? 'CV' : 'Resume'} PDF`}
                className="resume-iframe"
              />
            </div>

            <div className="modal-panel-footer">
              <span>{activeFilename}</span>
              <div className="d-flex flex-wrap gap-2">
                <a
                  href={activeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-light btn-sm"
                >
                  Open in New Tab
                </a>
                <a
                  href={activeUrl}
                  download={activeFilename}
                  className="btn btn-accent btn-sm"
                >
                  Download PDF
                </a>
              </div>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
