import { useState } from 'react';
import SectionTitle from './SectionTitle.jsx';
import Icon from './Icon.jsx';

const FAQ_ITEMS = [
  {
    id: 'roles',
    question: 'What roles are you targeting?',
    answer:
      'I am seeking entry-level Python Developer, Full-Stack Developer (Django/Flask/React), and Junior Backend Engineer opportunities, with supporting strengths in Applied Machine Learning and Cybersecurity.',
  },
  {
    id: 'stack',
    question: 'Which technologies do you work with most?',
    answer:
      'My primary stack includes Python, Django, Flask, MySQL, SQLite, React, JavaScript, HTML5, CSS3, and Bootstrap 5, alongside scikit-learn, pandas, NumPy, Redis, Linux, and Git.',
  },
  {
    id: 'projects',
    question: 'Are your featured projects available on GitHub?',
    answer:
      'Yes. All four featured projects have public GitHub repository hyperlinks directly on the Projects page and individual Mission debrief routes, with live deployment links shown wherever available.',
  },
];

export default function FaqSection() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  const toggleItem = (id) => {
    setOpenId((current) => (current === id ? '' : id));
  };

  return (
    <section id="faq" className="section-padding section-alt">
      <div className="container">
        <SectionTitle
          eyebrow="// Frequently asked"
          title="Quick answers"
          description="Common questions from recruiters and engineering teams."
        />

        <div className="faq-list">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const btnId = `faq-btn-${item.id}`;
            return (
              <div className="tactical-panel" key={item.id}>
                <h3 className="m-0">
                  <button
                    id={btnId}
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                  >
                    <span>{item.question}</span>
                    <Icon name={isOpen ? 'chevronUp' : 'chevronDown'} size={18} />
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className="faq-panel"
                  >
                    <p className="mb-0">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
