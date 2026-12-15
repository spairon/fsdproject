// pages/GigDetails.jsx
// Shows full details of one Gig, freelancer's ProfileCard, Save Gig, Order Gig -> Order Details,
// and Edit/Delete actions for the gig owner.

import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api, { getSavedGigIds, toggleSavedGigId } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ProfileCard from '../components/ProfileCard';

const GigDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [gig, setGig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [ordering, setOrdering] = useState(false);
  const [savedIds, setSavedIds] = useState(() => getSavedGigIds(user?._id));

  useEffect(() => {
    const loadGig = async () => {
      try {
        const response = await api.get(`/gigs/${id}`);
        setGig(response.data.gig);
      } catch (err) {
        setError('Gig not found.');
      } finally {
        setLoading(false);
      }
    };
    loadGig();
  }, [id]);

  const isSaved = Boolean(user && gig && savedIds.includes(gig._id));

  const handleToggleSave = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setSavedIds(toggleSavedGigId(user._id, gig._id));
  };

  const handleOrderGig = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    setOrdering(true);
    setError('');
    try {
      const response = await api.post(`/orders/gig/${gig._id}`);
      navigate(`/orders/${response.data.order._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not place order.');
    } finally {
      setOrdering(false);
    }
  };

  const handleDeleteGig = async () => {
    if (!window.confirm('Are you sure you want to delete this gig?')) return;
    try {
      await api.delete(`/gigs/${gig._id}`);
      navigate('/dashboard/gigs');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete gig.');
    }
  };

  if (loading) return <div className="section container">Loading gig details...</div>;
  if (error && !gig) return <div className="section container alert alert-error">{error}</div>;

  const isOwner = user && gig.freelancer?._id === user._id;

  return (
    <div className="section">
      <div className="container">
        <Link to="/gigs" className="nav-link" style={{ display: 'inline-block', marginBottom: '14px' }}>
          ← Back to Explore Gigs
        </Link>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="two-col-layout">
          <div className="card">
            <div className="card-top-row">
              <span className="badge badge-blue">{gig.category}</span>
              <span className="price-tag">₹{gig.price}</span>
            </div>

            <h2 style={{ marginBottom: '10px' }}>{gig.title}</h2>
            <p className="meta-small" style={{ marginBottom: '16px' }}>
              Estimated Delivery: <strong>{gig.deliveryDays} day(s)</strong>
            </p>
            <p style={{ whiteSpace: 'pre-line', marginBottom: '18px' }}>{gig.description}</p>

            {gig.skills && gig.skills.length > 0 && (
              <div className="tag-list" style={{ marginBottom: '20px' }}>
                {gig.skills.map((skill) => (
                  <span key={skill} className="tag-chip">
                    {skill}
                  </span>
                ))}
              </div>
            )}

            {isOwner ? (
              <div className="hero-actions">
                <Link to={`/gigs/${gig._id}/edit`} className="btn btn-primary">
                  Edit Gig
                </Link>
                <button type="button" onClick={handleDeleteGig} className="btn btn-danger">
                  Delete Gig
                </button>
              </div>
            ) : (
              <div className="hero-actions">
                <button
                  type="button"
                  onClick={handleOrderGig}
                  className="btn btn-primary"
                  disabled={ordering}
                >
                  {ordering ? 'Creating Order...' : `Hire & Order Gig (₹${gig.price})`}
                </button>
                <button
                  type="button"
                  onClick={handleToggleSave}
                  className={`btn ${isSaved ? 'btn-primary' : 'btn-outline'}`}
                >
                  {isSaved ? 'Saved' : 'Save Gig'}
                </button>
              </div>
            )}
          </div>

          <div>
            <ProfileCard student={gig.freelancer} />
            <div style={{ marginTop: '12px' }}>
              <Link to={`/talent/${gig.freelancer?._id}`} className="btn btn-outline" style={{ width: '100%' }}>
                View Freelancer Profile &amp; Reviews
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GigDetails;
