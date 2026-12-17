import { Suspense, lazy, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import profile from '../data/profile.js';
import Icon from './Icon.jsx';

const ThreeHeroScene = lazy(() => import('./tactical/ThreeHeroScene.jsx'));
const HERO_CHIPS = ['Python', 'Django & Flask', 'React & MySQL'];

export default function Hero() {
  const heroRef = useRef(null);
  const statRefs = useRef([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 18,
        opacity: 0,
        duration: 0.45,
        stagger: 0.07,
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

  return (
    <section ref={heroRef} className="hero-section hero-editorial-stage">
      {/* Enormous Oversized Didone Serif Backdrop overlapping with 3D Point-Cloud Portrait */}
      <div className="hero-monumental-type" aria-hidden="true">
        <span>SUDINESH</span>
        <span>VULUVALA</span>
      </div>

      <Suspense fallback={null}>
        <ThreeHeroScene imageSrc={profile.profileImage} />
      </Suspense>

      <div className="container hero-foreground">
        <div className="hero-layout">
          <div>
            <div className="hero-anim hero-availability">
              <span className="hud-status-dot" aria-hidden="true" />
              <span className="mono-label champagne-text">{profile.availability}</span>
            </div>

            <div className="hero-anim mono-label silver-text">// 00. Generative Dossier</div>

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
                className="btn btn-ghost"
              >
                <Icon name="github" size={16} />
                <span>GitHub</span>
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

          <div className="hero-photo-col">
            <div className="tactical-portrait-frame luxury-portrait-frame">
              <div className="portrait-img-box">
                <img
                  src={profile.profileImage}
                  srcSet="/profile-480.webp 480w, /profile-768.webp 768w, /profile.webp 1200w"
                  sizes="(max-width: 767px) 90vw, 360px"
                  alt={`Portrait of ${profile.name}`}
                  width="360"
                  height="420"
                  className="tactical-portrait-img luxury-portrait-img"
                  fetchPriority="high"
                />
              </div>
              <div className="portrait-hud-bottom">
                <span className="mono-label">SUDINESH REDDY</span>
                <span className="mono-label champagne-text">B.TECH CSE · 2026</span>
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
