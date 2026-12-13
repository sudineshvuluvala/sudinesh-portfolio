import { Link } from 'react-router-dom';
import profile from '../data/profile.js';
import usePageMeta from '../hooks/usePageMeta.js';
import Icon from '../components/Icon.jsx';

export default function NotFound() {
  usePageMeta({
    title: `404 Page Not Found | ${profile.name}`,
    description: profile.copy.notFoundDescription,
    path: '/404',
    noindex: true,
  });

  return (
    <section className="section-padding">
      <div className="container">
        <div className="tactical-panel p-5 text-center">
          <span className="mono-label accent-text">{profile.copy.notFoundEyebrow}</span>
          <h1 className="mt-2 mb-3">{profile.copy.notFoundTitle}</h1>
          <p className="secondary-text mb-4">{profile.copy.notFoundDescription}</p>
          <Link to="/" className="btn btn-accent">
            <Icon name="arrowLeft" size={16} />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
