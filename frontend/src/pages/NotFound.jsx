// pages/NotFound.jsx
// Clean 404 fallback page shown when a user visits an unknown URL.

import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="section">
      <div className="container" style={{ maxWidth: '580px', textAlign: 'center' }}>
        <div className="card">
          <span className="badge badge-blue" style={{ marginBottom: '12px' }}>
            404 Error
          </span>
          <h2 style={{ marginBottom: '10px' }}>Page Not Found</h2>
          <p className="card-desc">
            The CampusGigs page you are looking for does not exist or may have moved.
          </p>
          <div className="hero-actions" style={{ justifyContent: 'center' }}>
            <Link to="/" className="btn btn-primary">
              Go to Home
            </Link>
            <Link to="/gigs" className="btn btn-outline">
              Explore Gigs
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
