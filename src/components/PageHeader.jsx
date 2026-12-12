import { Link } from 'react-router-dom';
import profile from '../data/profile.js';

export default function PageHeader({ eyebrow, title, highlight, description }) {
  return (
    <section className="page-header">
      <div className="container">
        <nav className="breadcrumb-line" aria-label="Breadcrumb">
          <Link to="/">{profile.copy.home}</Link>
          <i className="bi bi-chevron-right" aria-hidden="true" />
          <span>{`${title} ${highlight || ''}`.trim()}</span>
        </nav>

        {eyebrow && <span className="eyebrow mt-3">{eyebrow}</span>}
        <h1 className="page-title">
          {title} {highlight && <span className="accent-text">{highlight}</span>}
        </h1>
        {description && <p className="page-description">{description}</p>}
      </div>
    </section>
  );
}
