// components/GigCard.jsx
// Reusable card component displaying a gig summary with View Details, Save Gig, and Freelancer links.

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getSavedGigIds, toggleSavedGigId } from '../services/api';

const GigCard = ({ gig, onSaveChange }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [savedIds, setSavedIds] = useState(() => getSavedGigIds(user?._id));

  const isSaved = Boolean(user && savedIds.includes(gig._id));

  const handleToggleSave = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    const updated = toggleSavedGigId(user._id, gig._id);
    setSavedIds(updated);
    if (onSaveChange) onSaveChange(updated);
  };

  return (
    <div className="card gig-card">
      <div className="card-top-row">
        <span className="badge badge-blue">{gig.category}</span>
        <span className="price-tag">₹{gig.price}</span>
      </div>

      <h3 className="card-title">{gig.title}</h3>
      <p className="card-desc">
        {gig.description.length > 110
          ? `${gig.description.slice(0, 110)}...`
          : gig.description}
      </p>

      {gig.skills && gig.skills.length > 0 && (
        <div className="tag-list">
          {gig.skills.slice(0, 3).map((skill) => (
            <span key={skill} className="tag-chip">
              {skill}
            </span>
          ))}
        </div>
      )}

      <div className="card-footer-row">
        <div className="meta-small">
          {gig.freelancer?._id ? (
            <span>
              By{' '}
              <Link to={`/talent/${gig.freelancer._id}`} style={{ fontWeight: 600 }}>
                {gig.freelancer.name}
              </Link>
            </span>
          ) : (
            <span>By Student</span>
          )}
          <span> • {gig.deliveryDays} day(s)</span>
        </div>

        <div className="hero-actions" style={{ gap: '8px' }}>
          <button
            type="button"
            onClick={handleToggleSave}
            className={`btn btn-sm ${isSaved ? 'btn-primary' : 'btn-outline'}`}
          >
            {isSaved ? 'Saved' : 'Save Gig'}
          </button>
          <Link to={`/gigs/${gig._id}`} className="btn btn-outline btn-sm">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default GigCard;
