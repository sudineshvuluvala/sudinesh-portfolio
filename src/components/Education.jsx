import profile from '../data/profile.js';
import SectionTitle from './SectionTitle.jsx';
import Icon from './Icon.jsx';

export default function Education() {
  return (
    <section id="education" className="section-padding">
      <div className="container">
        <SectionTitle
          eyebrow={profile.copy.educationEyebrow}
          title={profile.copy.educationTitle}
          description={profile.copy.educationDescription}
        />

        <div className="timeline">
          {profile.education.map((item, idx) => (
            <article className="tactical-panel timeline-card" key={item.id}>
              <span className="hud-bracket tl" aria-hidden="true" />
              <span className="hud-bracket br" aria-hidden="true" />

              <div className="timeline-topline">
                <span className="mono-label arc-text">{item.period}</span>
                <span className="mono-label gold-text">{item.code}</span>
              </div>

              <div className="d-flex align-items-center gap-2 mb-1">
                <Icon name={idx === 0 ? 'award' : 'book'} size={18} />
                <h3 className="h4 mb-0">{item.qualification}</h3>
              </div>

              {item.specialization && (
                <div className="gold-text fw-semibold mb-1" style={{ fontSize: '15px' }}>
                  {item.specialization}
                </div>
              )}

              <div className="secondary-text fw-semibold">
                {item.institution}
                {item.affiliation ? ` · ${item.affiliation}` : ''}
              </div>
              <p className="secondary-text mt-2 mb-0">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
