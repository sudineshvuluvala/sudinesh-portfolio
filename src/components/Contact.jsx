import { useRef, useState } from 'react';
import profile from '../data/profile.js';
import SectionTitle from './SectionTitle.jsx';
import Icon from './Icon.jsx';
import { sendContactEmail } from '../services/emailService.js';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

const COOLDOWN_MS = 15000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const lastSubmittedRef = useRef(0);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const validateForm = (data) => {
    const nextErrors = {};
    const name = data.name.trim();
    const email = data.email.trim();
    const subject = data.subject.trim();
    const message = data.message.trim();

    if (!name) nextErrors.name = 'Full name is required.';
    else if (name.length > 100) nextErrors.name = 'Name must be 100 characters or fewer.';

    if (!email) nextErrors.email = 'Email address is required.';
    else if (!EMAIL_REGEX.test(email)) nextErrors.email = 'Please enter a valid email address.';
    else if (email.length > 120) nextErrors.email = 'Email must be 120 characters or fewer.';

    if (!subject) nextErrors.subject = 'Subject is required.';
    else if (subject.length > 140) nextErrors.subject = 'Subject must be 140 characters or fewer.';

    if (!message) nextErrors.message = 'Message cannot be empty.';
    else if (message.length > 3000) nextErrors.message = 'Message must be 3000 characters or fewer.';

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (status === 'success' || status === 'error') {
      setStatus('idle');
      setStatusMessage('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    if (formData.website.trim() !== '') {
      setStatus('error');
      setStatusMessage('Unable to send message. Please email me directly.');
      return;
    }

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setStatusMessage('Please complete all required fields with valid information.');
      return;
    }

    const now = Date.now();
    if (now - lastSubmittedRef.current < COOLDOWN_MS) {
      setStatus('error');
      setStatusMessage('Please wait a few seconds before sending another message.');
      return;
    }

    setErrors({});
    setStatus('sending');
    setStatusMessage('');

    try {
      await sendContactEmail({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      });

      lastSubmittedRef.current = Date.now();
      setFormData(INITIAL_FORM);
      setStatus('success');
      setStatusMessage('Message sent. Thank you for reaching out — I will reply soon.');
    } catch (err) {
      if (import.meta.env.DEV) {
        console.error('[EmailJS]', err?.message || 'Submission failed');
      }
      setStatus('error');
      setStatusMessage(
        'Could not send automatically right now. Please try again or use the direct email link.'
      );
    }
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    formData.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    formData.message ? `${formData.message}\n\nFrom: ${formData.name} (${formData.email})` : ''
  )}`;

  return (
    <section id="contact" className="band-cobalt section-padding">
      <div className="container">
        <SectionTitle
          eyebrow={profile.copy.contactEyebrow}
          title={profile.copy.contactTitle}
          description={profile.copy.contactDescription}
        />

        <div className="contact-grid">
          <div className="contact-panel-white d-grid gap-3 align-content-start">
            <span className="mono-label" style={{ color: 'var(--cobalt)' }}>
              DIRECT CHANNELS
            </span>

            <a href={`mailto:${profile.email}`} className="contact-detail-row">
              <Icon name="mail" size={18} />
              <div>
                <div className="mono-label" style={{ color: 'var(--muted-light)' }}>Email</div>
                <div>{profile.email}</div>
              </div>
            </a>

            <a href="tel:+917661020602" className="contact-detail-row">
              <Icon name="phone" size={18} />
              <div>
                <div className="mono-label" style={{ color: 'var(--muted-light)' }}>Phone</div>
                <div>{profile.phone}</div>
              </div>
            </a>

            <div className="contact-detail-row">
              <Icon name="pin" size={18} />
              <div>
                <div className="mono-label" style={{ color: 'var(--muted-light)' }}>Location</div>
                <div>{profile.location}</div>
              </div>
            </div>

            <div className="d-flex flex-wrap gap-2 pt-2">
              <button type="button" className="btn btn-ink btn-sm" onClick={handleCopyEmail}>
                <Icon name={copiedEmail ? 'check' : 'copy'} size={15} />
                <span>{copiedEmail ? 'Email Copied' : 'Copy Email'}</span>
              </button>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-surface btn-sm"
                style={{ color: 'var(--ink)', borderColor: 'var(--ink)' }}
              >
                <Icon name="github" size={15} />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-surface btn-sm"
                style={{ color: 'var(--ink)', borderColor: 'var(--ink)' }}
              >
                <Icon name="linkedin" size={15} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <form
            className="contact-panel-white"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Contact form"
          >
            <div
              style={{
                position: 'absolute',
                left: '-9999px',
                width: '1px',
                height: '1px',
                overflow: 'hidden',
              }}
              aria-hidden="true"
            >
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={formData.website}
                onChange={handleChange}
              />
            </div>

            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label" htmlFor="contact-name">
                  Full name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  maxLength={100}
                  className={`form-control ${errors.name ? 'is-invalid-tactical' : ''}`}
                  value={formData.name}
                  onChange={handleChange}
                  disabled={status === 'sending'}
                  required
                />
                {errors.name && <span className="field-error-text">{errors.name}</span>}
              </div>

              <div className="col-md-6">
                <label className="form-label" htmlFor="contact-email">
                  Email address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  maxLength={120}
                  className={`form-control ${errors.email ? 'is-invalid-tactical' : ''}`}
                  value={formData.email}
                  onChange={handleChange}
                  disabled={status === 'sending'}
                  required
                />
                {errors.email && <span className="field-error-text">{errors.email}</span>}
              </div>

              <div className="col-12">
                <span className="form-label">Quick topic</span>
                <div className="filter-bar mb-2" style={{ '--surface-border': 'var(--border-light)', '--surface-text': 'var(--ink)' }}>
                  {profile.contact.subjects.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      className={`filter-btn ${formData.subject === topic ? 'active' : ''}`}
                      onClick={() => {
                        setFormData((prev) => ({ ...prev, subject: topic }));
                        if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                      }}
                    >
                      {topic}
                    </button>
                  ))}
                </div>

                <label className="form-label" htmlFor="contact-subject">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  maxLength={140}
                  className={`form-control ${errors.subject ? 'is-invalid-tactical' : ''}`}
                  value={formData.subject}
                  onChange={handleChange}
                  disabled={status === 'sending'}
                  required
                />
                {errors.subject && <span className="field-error-text">{errors.subject}</span>}
              </div>

              <div className="col-12">
                <label className="form-label" htmlFor="contact-message">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  maxLength={3000}
                  className={`form-control ${errors.message ? 'is-invalid-tactical' : ''}`}
                  value={formData.message}
                  onChange={handleChange}
                  disabled={status === 'sending'}
                  required
                />
                {errors.message && <span className="field-error-text">{errors.message}</span>}
              </div>

              <div className="col-12 d-flex flex-wrap align-items-center gap-2">
                <button type="submit" className="btn btn-primary-cobalt" disabled={status === 'sending'}>
                  <Icon name="send" size={16} />
                  <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
                </button>

                {status === 'error' && (
                  <a href={mailtoHref} className="btn btn-ink">
                    <Icon name="mail" size={16} />
                    <span>Open Email App</span>
                  </a>
                )}
              </div>

              <div className="col-12" aria-live="polite">
                {status === 'success' && (
                  <div className="comms-status-box" role="status">
                    <strong className="d-block mb-1">Message delivered</strong>
                    <span>{statusMessage}</span>
                  </div>
                )}
                {status === 'error' && statusMessage && (
                  <div className="comms-status-box" role="alert" style={{ borderColor: '#B91C1C' }}>
                    <strong className="d-block mb-1">Could not send message</strong>
                    <span>{statusMessage}</span>
                  </div>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
