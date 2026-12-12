import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Skills from '../components/Skills.jsx';
import Projects from '../components/Projects.jsx';
import Experience from '../components/Experience.jsx';
import Education from '../components/Education.jsx';
import Certifications from '../components/Certifications.jsx';
import ResumeSection from '../components/ResumeSection.jsx';
import FaqSection from '../components/FaqSection.jsx';
import Contact from '../components/Contact.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects limit={6} />
      <Experience limit={3} />
      <Education compact />
      <Certifications limit={3} />
      <ResumeSection />
      <FaqSection />
      <Contact />
    </>
  );
}
