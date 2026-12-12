import { useState } from 'react';
import profile from '../data/profile.js';
import SectionTitle from './SectionTitle.jsx';

const CORE_PILLARS = [
  {
    code: '01',
    icon: 'bi-code-square',
    title: 'FULL-STACK PYTHON',
    detail: 'Django & Flask web applications, REST APIs, auth, and CSRF security.',
  },
  {
    code: '02',
    icon: 'bi-shield-check',
    title: 'CYBERSECURITY',
    detail: 'Vulnerability assessment, ethical hacking fundamentals, and network defense.',
  },
  {
    code: '03',
    icon: 'bi-cpu',
    title: 'APPLIED ML',
    detail: 'scikit-learn ensemble models, feature engineering, and model evaluation.',
  },
  {
    code: '04',
    icon: 'bi-database',
    title: 'DATABASE SYSTEMS',
    detail: 'MySQL 8, SQLite, triggers, stored procedures, and ACID transactions.',
  },
];

const ABOUT_TABS = [
  {
    id: 'background',
    label: 'BACKGROUND',
    title: 'Computer Science & Engineering Foundation',
    text: profile.aboutParagraphs[0],
  },
  {
    id: 'experience',
    label: 'INTERNSHIPS',
    title: 'Five Hands-On Industry Internships',
    text: profile.aboutParagraphs[1],
  },
  {
    id: 'interests',
    label: 'SPECIALIZATION',
    title: 'Practical Software, Security & ML',
    text: profile.aboutParagraphs[2],
  },
];

export default function About() {
  const [activeTab, setActiveTab] = useState(ABOUT_TABS[0].id);
  const currentTab = ABOUT_TABS.find((t) => t.id === activeTab) || ABOUT_TABS[0];

  return (
    <section id="about" className="section-padding section-alt">
      <div className="container">
        <SectionTitle
          eyebrow={profile.copy.aboutEyebrow}
          title={profile.copy.aboutTitle}
        />

        <div className="about-layout">
          <div className="about-text-col">
            <div className="filter-bar mb-3" role="tablist" aria-label="About sections">
              {ABOUT_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className={`filter-btn ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="tactical-panel p-4 mb-4">
              <span className="hud-bracket tl" aria-hidden="true" />
              <span className="hud-bracket br" aria-hidden="true" />
              <h3 className="h5 mb-2">{currentTab.title}</h3>
              <p className="about-paragraph mb-0">{currentTab.text}</p>
            </div>

            <div className="about-facts">
              <div className="about-fact-item">
                <span className="fact-label">DEGREE</span>
                <strong>B.Tech in Computer Science &amp; Engineering (2022–2026)</strong>
              </div>
              <div className="about-fact-item">
                <span className="fact-label">INSTITUTION</span>
                <strong>SVR Engineering College (JNTU Anantapur)</strong>
              </div>
              <div className="about-fact-item">
                <span className="fact-label">FOCUS AREAS</span>
                <strong>Python, Full-Stack Web, Cybersecurity &amp; Machine Learning</strong>
              </div>
            </div>
          </div>

          <div className="about-media-col">
            <div className="tactical-panel about-banner-frame">
              <span className="hud-bracket tl" aria-hidden="true" />
              <span className="hud-bracket tr" aria-hidden="true" />
              <span className="hud-bracket bl" aria-hidden="true" />
              <span className="hud-bracket br" aria-hidden="true" />
              <img
                src={profile.heroImage}
                alt="Sudinesh Reddy Vuluvala outdoors"
                className="about-banner-image"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div className="row g-3 mt-4">
          {CORE_PILLARS.map((pillar) => (
            <div className="col-sm-6 col-lg-3" key={pillar.title}>
              <article className="tactical-panel pillar-card h-100">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <span className="pillar-icon mb-0">
                    <i className={`bi ${pillar.icon}`} aria-hidden="true" />
                  </span>
                  <span className="mono-label">//{pillar.code}</span>
                </div>
                <h3 className="h6 mb-1">{pillar.title}</h3>
                <p className="mb-0 small">{pillar.detail}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
