import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import profile from '../data/profile.js';

const SPECIALIZATION_TAGS = [
  'Python & Django / Flask',
  'Full-Stack Web',
  'Cybersecurity & VAPT',
  'Applied Machine Learning',
];

export default function Hero() {
  const heroRef = useRef(null);
  const photoFrameRef = useRef(null);
  const [isTouchTilted, setIsTouchTilted] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handlePhotoMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const frame = photoFrameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const py = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    frame.style.transform = `perspective(950px) rotateX(${(-py * 5).toFixed(
      2
    )}deg) rotateY(${(px * 6).toFixed(2)}deg)`;
  };

  const handlePhotoLeave = () => {
    if (photoFrameRef.current) photoFrameRef.current.style.transform = '';
  };

  const handlePhotoTouch = (e) => {
    if (e.pointerType !== 'touch') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setIsTouchTilted((prev) => !prev);
  };

  return (
    <section ref={heroRef} className="hero-section">
      <div className="container">
        <div className="hero-layout">
          <div className="hero-copy">
            <div className="hero-anim tactical-kicker">
              <span className="kicker-code">// OPERATOR DOSSIER</span>
              <span className="kicker-status">
                <span className="hud-status-dot" aria-hidden="true" />
                {profile.availability}
              </span>
            </div>

            <h1 className="hero-anim hero-title">{profile.name}</h1>

            <p className="hero-anim hero-subtitle">{profile.headline}</p>

            <p className="hero-anim hero-description">{profile.introduction}</p>

            <div className="hero-anim hero-spec-tags">
              {SPECIALIZATION_TAGS.map((tag) => (
                <span className="tactical-chip" key={tag}>
                  {tag}
                </span>
              ))}
            </div>

            <div className="hero-anim hero-actions">
              <Link to="/contact" className="btn btn-accent magnetic-btn">
                {profile.copy.getInTouch}
                <i className="bi bi-arrow-right ms-2" aria-hidden="true" />
              </Link>
              <Link to="/projects" className="btn btn-outline-light magnetic-btn">
                {profile.copy.exploreWork}
              </Link>
            </div>

            <div className="hero-anim hero-links-row">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="hero-social-link"
              >
                <i className="bi bi-github" aria-hidden="true" />
                <span>GITHUB</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hero-social-link"
              >
                <i className="bi bi-linkedin" aria-hidden="true" />
                <span>LINKEDIN</span>
              </a>
              <a
                href={profile.resume}
                download="Sudinesh_Reddy_Vuluvala_Resume.pdf"
                className="hero-social-link"
              >
                <i className="bi bi-download" aria-hidden="true" />
                <span>RESUME PDF</span>
              </a>
              <span className="hero-location">
                <i className="bi bi-geo-alt" aria-hidden="true" />
                <span>{profile.location}</span>
              </span>
            </div>
          </div>

          <div className="hero-anim hero-photo-col">
            <div
              ref={photoFrameRef}
              className={`tactical-portrait-frame${isTouchTilted ? ' is-touch-tilted' : ''}`}
              onPointerMove={handlePhotoMove}
              onPointerLeave={handlePhotoLeave}
              onPointerDown={handlePhotoTouch}
            >
              <span className="hud-bracket tl" aria-hidden="true" />
              <span className="hud-bracket tr" aria-hidden="true" />
              <span className="hud-bracket bl" aria-hidden="true" />
              <span className="hud-bracket br" aria-hidden="true" />

              <div className="portrait-hud-top">
                <span className="mono-label">ID // SRV-2026</span>
                <span className="mono-label accent-text">STATUS: ACTIVE</span>
              </div>

              <div className="portrait-img-box">
                <img
                  src={profile.profileImage}
                  alt={`Portrait of ${profile.name}`}
                  className="tactical-portrait-img"
                  fetchPriority="high"
                />
                <div className="portrait-scan-overlay" aria-hidden="true" />
              </div>

              <div className="portrait-hud-bottom">
                <span>B.TECH CSE (2022–2026)</span>
                <span>NANDYAL, IN</span>
              </div>
            </div>
          </div>
        </div>

        {/* Genuine Quick Statistics Strip */}
        <div className="hero-anim tactical-stats-grid">
          {profile.quickStats.map((stat) => (
            <div className="tactical-stat-cell" key={stat.label}>
              <span className="mono-label">{stat.label}</span>
              <strong className="tactical-stat-value">{stat.value}</strong>
              <span className="tactical-stat-detail">{stat.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
