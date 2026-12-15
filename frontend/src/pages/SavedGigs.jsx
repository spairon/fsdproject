// pages/SavedGigs.jsx
// Displays gigs bookmarked by the logged-in student using GigCard.

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { getSavedGigIds } from '../services/api';
import { useAuth } from '../context/AuthContext';
import GigCard from '../components/GigCard';

const SavedGigs = () => {
  const { user } = useAuth();
  const [savedGigs, setSavedGigs] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadSavedGigs = async () => {
    setLoading(true);
    try {
      const savedIds = getSavedGigIds(user?._id);
      if (savedIds.length === 0) {
        setSavedGigs([]);
        setLoading(false);
        return;
      }
      const response = await api.get('/gigs');
      setSavedGigs(response.data.gigs.filter((gig) => savedIds.includes(gig._id)));
    } catch (error) {
      setSavedGigs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSavedGigs();
  }, [user]);

  return (
    <div>
      <div className="dashboard-header">
        <div>
          <h2>Saved Gigs</h2>
          <p className="meta-small">Gigs you bookmarked to check or hire later.</p>
        </div>
        <Link to="/gigs" className="btn btn-outline btn-sm">
          Explore Gigs
        </Link>
      </div>

      {loading ? (
        <p>Loading saved gigs...</p>
      ) : savedGigs.length === 0 ? (
        <div className="card">
          <p style={{ marginBottom: '12px' }}>You have not saved any gigs yet.</p>
          <Link to="/gigs" className="btn btn-primary btn-sm">
            Browse Gigs
          </Link>
        </div>
      ) : (
        <div className="cards-grid">
          {savedGigs.map((gig) => (
            <GigCard key={gig._id} gig={gig} onSaveChange={loadSavedGigs} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedGigs;
