// pages/MyGigs.jsx
// Dashboard page showing only the logged-in student's published gigs with Edit and Delete actions.

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const MyGigs = () => {
  const { user } = useAuth();
  const [gigs, setGigs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const loadMyGigs = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const response = await api.get('/gigs', { params: { freelancer: user._id } });
      setGigs(response.data.gigs);
    } catch (error) {
      setMessage('Could not load your gigs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMyGigs();
  }, [user]);

  const handleDelete = async (gigId) => {
    if (!window.confirm('Delete this gig permanently?')) return;
    try {
      await api.delete(`/gigs/${gigId}`);
      setGigs((prev) => prev.filter((item) => item._id !== gigId));
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to delete gig.');
    }
  };

  return (
    <div>
      <div className="dashboard-header">
        <div>
          <h2>My Gigs</h2>
          <p className="meta-small">Manage the freelance services you offer on CampusGigs.</p>
        </div>
        <Link to="/gigs/create" className="btn btn-primary btn-sm">
          + Post a Gig
        </Link>
      </div>

      {message && <div className="alert alert-error">{message}</div>}

      {loading ? (
        <p>Loading your gigs...</p>
      ) : gigs.length === 0 ? (
        <div className="card">
          <p style={{ marginBottom: '12px' }}>You have not published any gigs yet.</p>
          <Link to="/gigs/create" className="btn btn-primary btn-sm">
            Post Your First Gig
          </Link>
        </div>
      ) : (
        <div className="stack-list">
          {gigs.map((gig) => (
            <div key={gig._id} className="card">
              <div className="card-top-row">
                <span className="badge badge-blue">{gig.category}</span>
                <span className="price-tag">
                  ₹{gig.price} • {gig.deliveryDays} day(s)
                </span>
              </div>
              <h3 className="card-title">{gig.title}</h3>
              <p className="card-desc">{gig.description}</p>
              <div className="hero-actions">
                <Link to={`/gigs/${gig._id}`} className="btn btn-outline btn-sm">
                  View Details
                </Link>
                <Link to={`/gigs/${gig._id}/edit`} className="btn btn-primary btn-sm">
                  Edit Gig
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(gig._id)}
                  className="btn btn-danger btn-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyGigs;
