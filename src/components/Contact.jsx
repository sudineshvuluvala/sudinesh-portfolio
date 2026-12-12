import { useEffect, useRef, useState } from 'react';
import profile from '../data/profile.js';
import SectionTitle from './SectionTitle.jsx';
import { sendContactEmail } from '../services/emailService.js';

const INITIAL_FORM_DATA = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const COOLDOWN_MS = 15000;

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [honeypot, setHoneypot] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [copiedField, setCopiedField] = useState('');
  const [showDraftPreview, setShowDraftPreview] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [cooldownUntil, setCooldownUntil] = useState(0);
  const [cooldownLeft, setCooldownLeft] = useState(0);
  const [txState, setTxState] = useState({ status: 'idle', detail: '' });
  const lastSubmittedHashRef = useRef('');

  useEffect(() => {
    if (!cooldownUntil) return undefined;
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((cooldownUntil - Date.now()) / 1000));
      setCooldownLeft(remaining);
      if (remaining === 0) setCooldownUntil(0);
    };
    tick();
    const timer = window.setInterval(tick, 500);
    return () => window.clearInterval(timer);
  }, [cooldownUntil]);

  const updateField = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (txState.status !== 'idle') {
      setTxState({ status: 'idle', detail: '' });
    }
  };

  const copyValue = (key, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedField(key);
    window.setTimeout(() => setCopiedField(''), 2000);
  };

  const validateForm = () => {
    const errors = {};
    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name) {
      errors.name = 'Full name is required.';
    } else if (name.length > 100) {
      errors.name = 'Name must be 100 characters or fewer.';
    }

    if (!email) {
      errors.email = 'Email address is required.';
    } else if (!EMAIL_PATTERN.test(email) || email.length > 254) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!subject) {
      errors.subject = 'Subject is required.';
    } else if (subject.length > 150) {
      errors.subject = 'Subject must be 150 characters or fewer.';
    }

    if (!message) {
      errors.message = 'Message cannot be empty.';
    } else if (message.length > 5000) {
      errors.message = 'Message must be 5000 characters or fewer.';
    }

    return errors;
  };

  const formatMessageBody = () =>
    [
      `Name: ${formData.name.trim() || 'Visitor'}`,
      `Email: ${formData.email.trim() || 'Not provided'}`,
      `Subject: ${formData.subject.trim() || 'General Inquiry'}`,
      '',
      formData.message.trim() || '[Your message here]',
    ].join('\n');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    // Silent honeypot check for automated spam bots
    if (honeypot.trim()) {
      return;
    }

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setTxState({
        status: 'validation',
        detail: 'Please complete all required fields with valid information.',
      });
      return;
    }

    if (cooldownLeft > 0) {
      setTxState({
        status: 'validation',
        detail: `Please wait ${cooldownLeft}s before sending another transmission.`,
      });
      return;
    }

    const payloadHash = `${formData.name.trim()}|${formData.email.trim()}|${formData.subject.trim()}|${formData.message.trim()}`;
    if (payloadHash === lastSubmittedHashRef.current) {
      setTxState({
        status: 'validation',
        detail: 'This exact message was already transmitted. Modify your message to send again.',
      });
      return;
    }

    setSubmitting(true);
    setFieldErrors({});
    setTxState({ status: 'sending', detail: '' });

    try {
      await sendContactEmail(formData);
      lastSubmittedHashRef.current = payloadHash;
      setFormData(INITIAL_FORM_DATA);
      setCooldownUntil(Date.now() + COOLDOWN_MS);
      setTxState({ status: 'success', detail: '' });
    } catch (error) {
      let detail = '';
      if (error?.status === 429) {
        detail = 'Rate limit reached. Please wait a moment before retrying.';
      } else if (error?.code === 'CONFIG_MISSING') {
        detail = 'Email service configuration is missing.';
      }
      setTxState({ status: 'error', detail });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyDraft = () => {
    const draft = `To: ${profile.email}\nSubject: Contact Us: ${
      formData.subject.trim() || 'Inquiry'
    }\n\n${formatMessageBody()}`;
    copyValue('draft', draft);
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container">
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
          <SectionTitle
            eyebrow="// DATA TRANSMISSION"
            title={profile.contact.heading}
            description={profile.contact.description}
          />

          <div className="comms-waveform" aria-hidden="true">
            <span className="mono-label me-2">
              {submitting ? 'SIGNAL: TRANSMITTING' : 'SIGNAL: READY'}
            </span>
            <span className="wave-bar" />
            <span className="wave-bar" />
            <span className="wave-bar" />
            <span className="wave-bar" />
            <span className="wave-bar" />
          </div>
        </div>

        <div className="row g-4">
          <div className="col-lg-5">
            <div className="tactical-panel contact-info-panel h-100">
              <span className="hud-bracket tl" aria-hidden="true" />
              <span className="hud-bracket br" aria-hidden="true" />
              <h3 className="h4 mb-2">DIRECT CHANNELS</h3>
              <p className="mb-4">
                Open to entry-level roles in Python Development, Full-Stack Engineering,
                Cybersecurity, and Machine Learning.
              </p>

              <div className="contact-channel-list">
                <div className="contact-detail-card">
                  <a className="contact-detail-main" href={`mailto:${profile.email}`}>
                    <span className="contact-detail-icon">
                      <i className="bi bi-envelope" aria-hidden="true" />
                    </span>
                    <span>
                      <small>EMAIL</small>
                      <strong>{profile.email}</strong>
                    </span>
                  </a>
                  <button
                    type="button"
                    className="copy-mini-btn"
                    onClick={() => copyValue('email', profile.email)}
                  >
                    {copiedField === 'email' ? 'COPIED' : 'COPY'}
                  </button>
                </div>

                <div className="contact-detail-card">
                  <a
                    className="contact-detail-main"
                    href={`tel:${profile.phone.replace(/\s/g, '')}`}
                  >
                    <span className="contact-detail-icon">
                      <i className="bi bi-telephone" aria-hidden="true" />
                    </span>
                    <span>
                      <small>PHONE</small>
                      <strong>{profile.phone}</strong>
                    </span>
                  </a>
                  <button
                    type="button"
                    className="copy-mini-btn"
                    onClick={() => copyValue('phone', profile.phone)}
                  >
                    {copiedField === 'phone' ? 'COPIED' : 'COPY'}
                  </button>
                </div>

                <div className="contact-detail-card">
                  <div className="contact-detail-main">
                    <span className="contact-detail-icon">
                      <i className="bi bi-geo-alt" aria-hidden="true" />
                    </span>
                    <span>
                      <small>LOCATION</small>
                      <strong>{profile.location}</strong>
                    </span>
                  </div>
                </div>
              </div>

              <div className="contact-social-row">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-light btn-sm"
                >
                  <i className="bi bi-github me-2" aria-hidden="true" />
                  GITHUB
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-light btn-sm"
                >
                  <i className="bi bi-linkedin me-2" aria-hidden="true" />
                  LINKEDIN
                </a>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <form
              className="tactical-panel contact-form h-100"
              onSubmit={handleSubmit}
              noValidate
            >
              <span className="hud-bracket tl" aria-hidden="true" />
              <span className="hud-bracket br" aria-hidden="true" />

              {submitting && (
                <div className="comms-scan-bar" aria-hidden="true" />
              )}

              <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                <h3 className="h4 mb-0">{profile.copy.sendMessage}</h3>
                <button
                  type="button"
                  className="btn btn-outline-light btn-sm"
                  onClick={() => setShowDraftPreview((prev) => !prev)}
                >
                  {showDraftPreview ? 'EDIT FORM' : 'PREVIEW'}
                </button>
              </div>
              <p className="mb-4">
                Transmissions are delivered directly to {profile.email} with your address
                set as Reply-To.
              </p>

              {/* Honeypot field for spam bots */}
              <div className="visually-hidden" aria-hidden="true">
                <label htmlFor="contact-company">Company</label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {showDraftPreview ? (
                <div className="draft-preview-box mb-3">
                  <div className="draft-preview-meta">
                    <div>
                      <strong>To:</strong> {profile.email}
                    </div>
                    <div>
                      <strong>Reply-To:</strong> {formData.email.trim() || 'Your email'}
                    </div>
                    <div>
                      <strong>Subject:</strong> Contact Us:{' '}
                      {formData.subject.trim() || 'General Inquiry'}
                    </div>
                  </div>
                  <pre className="draft-preview-body">{formatMessageBody()}</pre>
                </div>
              ) : (
                <>
                  <div className="mb-3">
                    <span className="form-label d-block">QUICK TOPICS</span>
                    <div className="filter-bar mb-2">
                      {profile.contact.subjects.map((topic) => (
                        <button
                          key={topic}
                          type="button"
                          className={`filter-btn ${
                            formData.subject === topic ? 'active' : ''
                          }`}
                          onClick={() => {
                            setFormData((curr) => ({ ...curr, subject: topic }));
                            if (fieldErrors.subject) {
                              setFieldErrors((prev) => ({ ...prev, subject: '' }));
                            }
                          }}
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="contact-name">
                        FULL NAME
                      </label>
                      <input
                        className={`form-control ${
                          fieldErrors.name ? 'is-invalid-tactical' : ''
                        }`}
                        id="contact-name"
                        name="name"
                        value={formData.name}
                        onChange={updateField}
                        placeholder="Enter your name"
                        autoComplete="name"
                        maxLength={100}
                        required
                      />
                      {fieldErrors.name && (
                        <small className="field-error-text">{fieldErrors.name}</small>
                      )}
                    </div>

                    <div className="col-md-6">
                      <label className="form-label" htmlFor="contact-email">
                        EMAIL ADDRESS
                      </label>
                      <input
                        className={`form-control ${
                          fieldErrors.email ? 'is-invalid-tactical' : ''
                        }`}
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={updateField}
                        placeholder="you@example.com"
                        autoComplete="email"
                        maxLength={254}
                        required
                      />
                      {fieldErrors.email && (
                        <small className="field-error-text">{fieldErrors.email}</small>
                      )}
                    </div>

                    <div className="col-12">
                      <label className="form-label" htmlFor="contact-subject">
                        SUBJECT
                      </label>
                      <input
                        className={`form-control ${
                          fieldErrors.subject ? 'is-invalid-tactical' : ''
                        }`}
                        id="contact-subject"
                        name="subject"
                        value={formData.subject}
                        onChange={updateField}
                        placeholder="e.g. Job Opportunity, Collaboration, Project Inquiry"
                        maxLength={150}
                        required
                      />
                      {fieldErrors.subject && (
                        <small className="field-error-text">{fieldErrors.subject}</small>
                      )}
                    </div>

                    <div className="col-12">
                      <label className="form-label" htmlFor="contact-message">
                        MESSAGE
                      </label>
                      <textarea
                        className={`form-control ${
                          fieldErrors.message ? 'is-invalid-tactical' : ''
                        }`}
                        id="contact-message"
                        name="message"
                        value={formData.message}
                        onChange={updateField}
                        placeholder="Write your complete message here..."
                        rows="5"
                        maxLength={5000}
                        required
                      />
                      {fieldErrors.message && (
                        <small className="field-error-text">{fieldErrors.message}</small>
                      )}
                    </div>
                  </div>
                </>
              )}

              {txState.status === 'success' && (
                <div className="form-status-alert is-success mt-3" role="status">
                  <strong className="d-block mono-label mb-1">
                    TRANSMISSION SUCCESSFUL
                  </strong>
                  <p className="mb-1">Your message has been delivered.</p>
                  <p className="mb-0 small">
                    Thank you for contacting me. I will get back to you as soon as possible.
                  </p>
                </div>
              )}

              {txState.status === 'error' && (
                <div className="form-status-alert is-error mt-3" role="alert">
                  <strong className="d-block mono-label mb-1">
                    TRANSMISSION FAILED
                  </strong>
                  <p className="mb-1">Your message could not be sent.</p>
                  <p className="mb-0 small">
                    {txState.detail ||
                      'Please try again or contact me directly through email.'}
                  </p>
                </div>
              )}

              {txState.status === 'validation' && (
                <div className="form-status-alert is-info mt-3" role="alert">
                  {txState.detail}
                </div>
              )}

              <div className="d-flex flex-wrap gap-2 pt-3">
                <button
                  type="submit"
                  className="btn btn-accent magnetic-btn"
                  disabled={submitting}
                >
                  {submitting
                    ? 'TRANSMITTING...'
                    : cooldownLeft > 0
                    ? `COOLDOWN (${cooldownLeft}S)`
                    : profile.copy.openEmail}
                </button>
                <button
                  type="button"
                  className="btn btn-outline-light"
                  onClick={handleCopyDraft}
                >
                  {copiedField === 'draft' ? 'COPIED' : 'COPY MESSAGE'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
