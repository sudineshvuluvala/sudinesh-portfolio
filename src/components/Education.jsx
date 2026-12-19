import profile from '../data/profile.js';
import SectionTitle from './SectionTitle.jsx';
import Icon from './Icon.jsx';

export default function Education() {
  return (
    <section id="education" className="band-white section-padding">
      <div className="container">
        <SectionTitle
          eyebrow={profile.copy.educationEyebrow}
          title={profile.copy.educationTitle}
          description={profile.copy.educationDescription}
        />

        <div className="timeline-list">
          {profile.education.map((item, idx) => (
            <article className="editorial-card timeline-entry" key={item.id}>
              <div className="d-flex flex-wrap justify-content-between gap-2 mb-2">
                <span className="mono-label accent-cobalt">{item.period}</span>
                <span className="mono-label">{item.code}</span>
              </div>

              <div className="d-flex align-items-center gap-2 mb-1">
                <Icon name={idx === 0 ? 'award' : 'book'} size={18} />
                <h3 className="h4 mb-0">{item.qualification}</h3>
              </div>

              {item.specialization && (
                <div className="accent-cobalt fw-semibold mb-1" style={{ fontSize: '15px' }}>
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
