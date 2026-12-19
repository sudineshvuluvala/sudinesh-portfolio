import profile from '../data/profile.js';
import usePageMeta from '../hooks/usePageMeta.js';
import Hero from '../components/Hero.jsx';
import Projects from '../components/Projects.jsx';
import About from '../components/About.jsx';
import Skills from '../components/Skills.jsx';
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
      <Projects limit={4} />
      <About />
      <Skills />
      <Experience limit={3} />
      <Certifications limit={6} />
      <ResumeSection />
      <FaqSection />
      <Contact />
    </>
  );
}
