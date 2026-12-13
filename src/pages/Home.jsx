import profile from '../data/profile.js';
import usePageMeta from '../hooks/usePageMeta.js';
import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Skills from '../components/Skills.jsx';
import Projects from '../components/Projects.jsx';
import Experience from '../components/Experience.jsx';
import Certifications from '../components/Certifications.jsx';
import ResumeSection from '../components/ResumeSection.jsx';
import FaqSection from '../components/FaqSection.jsx';
import Contact from '../components/Contact.jsx';

export default function Home() {
  usePageMeta({
    title: `${profile.name} | Python & Full-Stack Developer`,
    description: profile.introduction,
    path: '/',
  });

  return (
    <>
      <Hero />
      <div className="section-hairline" aria-hidden="true" />
      <About />
      <div className="section-hairline" aria-hidden="true" />
      <Skills />
      <div className="section-hairline" aria-hidden="true" />
      <Projects limit={6} />
      <div className="section-hairline" aria-hidden="true" />
      <Experience limit={3} />
      <div className="section-hairline" aria-hidden="true" />
      <Certifications limit={6} />
      <div className="section-hairline" aria-hidden="true" />
      <ResumeSection />
      <div className="section-hairline" aria-hidden="true" />
      <FaqSection />
      <div className="section-hairline" aria-hidden="true" />
      <Contact />
    </>
  );
}
