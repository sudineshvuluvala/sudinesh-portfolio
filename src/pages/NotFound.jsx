import { Link } from 'react-router-dom';
import profile from '../data/profile.js';

export default function NotFound() {
  return (
    <section className="not-found-section">
      <div className="container">
        <div className="surface-card text-center p-5 mx-auto" style={{ maxWidth: '580px' }}>
          <span className="not-found-code">404</span>
          <h1 className="h2 mb-3">{profile.copy.notFoundTitle}</h1>
          <p className="mb-4">{profile.copy.notFoundDescription}</p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Link to="/" className="btn btn-accent">
              Return Home
            </Link>
            <Link to="/projects" className="btn btn-outline-light">
              View Projects
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
