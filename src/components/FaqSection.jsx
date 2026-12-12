import { useState } from 'react';
import SectionTitle from './SectionTitle.jsx';
import ScrollReveal from './ScrollReveal.jsx';

const FAQ_ITEMS = [
  {
    id: 'roles',
    question: 'What roles are you currently targeting?',
    answer:
      'I am seeking entry-level opportunities as a Python Developer, Full Stack Developer, Cybersecurity Analyst, or Security Engineer where I can contribute to secure, scalable web applications and security workflows.',
  },
  {
    id: 'availability',
    question: 'When do you graduate and when can you join?',
    answer:
      'I am completing my B.Tech in Computer Science and Engineering (2022–2026) at SVR Engineering College (JNTU Anantapur) and am available for entry-level roles and immediate onboarding.',
  },
  {
    id: 'experience',
    question: 'What hands-on experience do you have from internships?',
    answer:
      'I have completed five internships across cybersecurity, ethical hacking, and web/mobile application development with organizations including Reshapp Software Solutions, Rooman Technologies, EduSkills Academy (APSCHE/AICTE), Palo Alto Networks Virtual Internship, and Blackbuck Engineers.',
  },
  {
    id: 'stack',
    question: 'Which technologies do you work with most?',
    answer:
      'My primary stack includes Python, Django, Flask, MySQL, SQLite, React, JavaScript, HTML5, CSS3, and Bootstrap 5, alongside machine learning tools (scikit-learn, pandas, NumPy) and security tools (Nmap, Wireshark, Burp Suite, Metasploit, SIEM).',
  },
  {
    id: 'projects',
    question: 'Are your featured projects available to inspect on GitHub?',
    answer:
      'Yes. All eight featured projects, including the Android Malware Detection system, AI-Powered Customer Support & Helpdesk, Smart Placement & Internship Portal, SmartCart, and Flight Reservation SQL system, have public source repositories linked directly on the Projects page.',
  },
];

export default function FaqSection() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  const toggleItem = (id) => {
    setOpenId((current) => (current === id ? '' : id));
  };

  return (
    <section id="faqs" className="section-padding section-alt">
      <div className="container">
        <ScrollReveal>
          <SectionTitle
            eyebrow="FAQ"
            title="Frequently asked questions"
            description="Quick answers about my background, availability, technical stack, and project work."
          />

          <div className="faq-list">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <article
                  className={`surface-card faq-item ${isOpen ? 'is-open' : ''}`}
                  key={item.id}
                >
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(item.id)}
                  >
                    <span>{item.question}</span>
                    <i
                      className={`bi ${isOpen ? 'bi-dash-lg' : 'bi-plus-lg'} faq-icon`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="faq-answer">
                      <p className="mb-0">{item.answer}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
