import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import profile from '../data/profile.js';
import Icon from './Icon.jsx';

export default function Hero() {
  const heroRef = useRef(null);
  const portraitRef = useRef(null);
  const [touchTilted, setTouchTilted] = useState(false);

  const handlePortraitMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = portraitRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const py = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    card.style.transform = `perspective(950px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg)`;
  };

  const handlePortraitLeave = () => {
    if (portraitRef.current) portraitRef.current.style.transform = '';
  };

  const handlePortraitTouch = (e) => {
    if (e.pointerType !== 'touch') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setTouchTilted((p) => !p);
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="band-paper hero-section">
      <div className="container">
        <div className="hero-editorial-grid">
          <div>
            <div className="hero-reveal hero-eyebrow-strip">
              <span className="hero-status-square" aria-hidden="true" />
              <span className="mono-label" style={{ color: 'var(--ink)' }}>
                {profile.availability}
              </span>
            </div>

            <h1 className="hero-reveal hero-display-headline">{profile.heroTitle}</h1>

            <div className="hero-reveal hero-identity-row">
              <span className="hero-name-tag">{profile.name}</span>
              <span className="hero-role-pill">{profile.headline}</span>
            </div>

            <p className="hero-reveal hero-intro-copy">{profile.introduction}</p>

            <div className="hero-reveal hero-actions">
              <Link to="/projects" className="btn btn-primary-cobalt">
                <span>{profile.copy.exploreWork}</span>
                <Icon name="arrowRight" size={16} />
              </Link>

              <a
                href={profile.resume}
                download="Sudinesh_Reddy_Vuluvala_Resume.pdf"
                className="btn btn-ink"
              >
                <Icon name="download" size={16} />
                <span>{profile.copy.downloadResume}</span>
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-surface"
              >
                <Icon name="github" size={16} />
                <span>GitHub</span>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost-surface"
              >
                <Icon name="linkedin" size={16} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="hero-reveal">
            <figure
              ref={portraitRef}
              className={`hero-portrait-card mb-0${touchTilted ? ' is-touch-tilted' : ''}`}
              onPointerMove={handlePortraitMove}
              onPointerLeave={handlePortraitLeave}
              onPointerDown={handlePortraitTouch}
            >
              <img
                src={profile.profileImage}
                srcSet="/profile-480.webp 480w, /profile-768.webp 768w, /profile.webp 1200w"
                sizes="(max-width: 767px) 90vw, 380px"
                alt={`Portrait of ${profile.name}`}
                width="380"
                height="400"
                className="hero-portrait-img"
                fetchPriority="high"
              />
              <figcaption className="hero-portrait-caption">
                <span className="mono-label" style={{ color: 'var(--ink)' }}>
                  {profile.brand}
                </span>
                <span className="mono-label" style={{ color: 'var(--cobalt)' }}>
                  {profile.location}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="hero-reveal hero-metrics-bar" aria-label="Portfolio overview">
          {profile.quickStats.map((stat) => (
            <div className="hero-metric-cell" key={stat.label}>
              <span className="mono-label">{stat.label}</span>
              <strong className="hero-metric-value">
                {String(stat.value).padStart(stat.value < 100 ? 2 : 4, '0')}
              </strong>
              <span className="secondary-text" style={{ fontSize: '13px' }}>
                {stat.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
