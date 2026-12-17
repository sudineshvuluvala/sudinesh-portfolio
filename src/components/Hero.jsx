import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import profile from '../data/profile.js';
import Icon from './Icon.jsx';

const ThreeHeroScene = lazy(() => import('./tactical/ThreeHeroScene.jsx'));

const HERO_CHIPS = ['Python', 'Django & Flask', 'React & MySQL'];

export default function Hero() {
  const heroRef = useRef(null);
  const photoFrameRef = useRef(null);
  const arcRingRef = useRef(null);
  const statRefs = useRef([]);
  const [isTouchTilted, setIsTouchTilted] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 16,
        opacity: 0,
        duration: 0.35,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      statRefs.current.forEach((el, idx) => {
        if (!el) return;
        const targetVal = profile.quickStats[idx]?.value ?? 0;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: targetVal,
          duration: 0.9,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = String(Math.round(obj.val)).padStart(targetVal < 100 ? 2 : 4, '0');
          },
        });
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Scroll-reactive arc ring rotation behind the hero portrait
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        if (arcRingRef.current) {
          const deg = Math.min(180, window.scrollY * 0.18);
          arcRingRef.current.style.transform = `rotate(${deg.toFixed(1)}deg)`;
        }
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handlePhotoMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const frame = photoFrameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const py = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    frame.style.transform = `perspective(950px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg)`;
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
      <Suspense fallback={null}>
        <ThreeHeroScene />
      </Suspense>
      <div className="container hero-foreground">
        <div className="hero-layout">
          <div>
            <div className="hero-anim hero-availability">
              <span className="hud-status-dot" aria-hidden="true" />
              <span className="mono-label arc-text">{profile.availability}</span>
            </div>

            <div className="hero-anim mono-label gold-text">// Stark-Tech Agent Dossier</div>

            <h1 className="hero-anim hero-name">{profile.name}</h1>
            <p className="hero-anim hero-role">{profile.headline}</p>
            <p className="hero-anim hero-intro">{profile.introduction}</p>

            <div className="hero-anim hero-chips" aria-label="Core technologies">
              {HERO_CHIPS.map((chip) => (
                <span key={chip} className="skill-chip-static">
                  {chip}
                </span>
              ))}
            </div>

            <div className="hero-anim hero-actions">
              <a
                href={profile.resume}
                download="Sudinesh_Reddy_Vuluvala_Resume.pdf"
                className="btn btn-accent"
              >
                <Icon name="download" size={16} />
                <span>{profile.copy.downloadResume}</span>
              </a>

              <Link to="/projects" className="btn btn-outline-light">
                <span>{profile.copy.exploreWork}</span>
                <Icon name="arrowRight" size={16} />
              </Link>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-icon-btn"
                aria-label="GitHub profile"
              >
                <Icon name="github" size={18} />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-icon-btn"
                aria-label="LinkedIn profile"
              >
                <Icon name="linkedin" size={18} />
              </a>
            </div>
          </div>

          <div className="hero-anim hero-photo-col">
            <div className="hero-arc-rings" aria-hidden="true">
              <svg
                ref={arcRingRef}
                className="hero-arc-svg"
                viewBox="0 0 400 400"
                fill="none"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="186"
                  stroke="#5CD6FF"
                  strokeOpacity="0.28"
                  strokeWidth="1.5"
                  strokeDasharray="14 8"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="164"
                  stroke="#E23636"
                  strokeOpacity="0.4"
                  strokeWidth="2"
                  strokeDasharray="48 18"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="140"
                  stroke="#F5B544"
                  strokeOpacity="0.25"
                  strokeWidth="1"
                />
              </svg>
            </div>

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
                <span className="mono-label arc-text">STATUS: ACTIVE</span>
              </div>

              <div className="portrait-img-box">
                <img
                  src={profile.profileImage}
                  srcSet="/profile-480.webp 480w, /profile-768.webp 768w, /profile.webp 1200w"
                  sizes="(max-width: 767px) 90vw, 350px"
                  alt={`Portrait of ${profile.name}`}
                  width="350"
                  height="360"
                  className="tactical-portrait-img"
                  fetchPriority="high"
                />
              </div>

              <div className="portrait-hud-bottom">
                <span className="mono-label">B.TECH CSE (2022-2026)</span>
                <span className="mono-label gold-text">NANDYAL, IN</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-anim tactical-stats-grid" aria-label="Portfolio summary">
          {profile.quickStats.map((stat, idx) => (
            <div className="tactical-stat-cell" key={stat.label}>
              <span className="mono-label">{stat.label}</span>
              <strong
                className="tactical-stat-value"
                ref={(el) => {
                  statRefs.current[idx] = el;
                }}
              >
                {String(stat.value).padStart(stat.value < 100 ? 2 : 4, '0')}
              </strong>
              <span className="tactical-stat-detail">{stat.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
