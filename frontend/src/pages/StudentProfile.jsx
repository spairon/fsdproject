// pages/StudentProfile.jsx
// Student profile page used both for /talent/:id (public) and /profile (logged-in student).
// Includes Contact / Hire actions for visitors and Edit Profile shortcut for the profile owner.

import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import ProfileCard from '../components/ProfileCard';
import GigCard from '../components/GigCard';

const StudentProfile = ({ profileIdOverride }) => {
  const { id } = useParams();
  const { user } = useAuth();
  const targetId = profileIdOverride || id;

  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!targetId) return;
    const loadProfile = async () => {
      setLoading(true);
      try {
        const response = await api.get(`/users/${targetId}`);
        setProfileData(response.data);
      } catch (err) {
        setError('Student profile not found.');
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, [targetId]);

  if (loading) return <div className="section container">Loading student profile...</div>;
  if (error || !profileData) {
    return <div className="section container alert alert-error">{error}</div>;
  }

  const { student, gigs, reviews, averageRating, totalReviews } = profileData;
  const isOwnProfile = user && user._id === student._id;

  const content = (
    <>
      {!profileIdOverride && (
        <Link
          to="/talent"
          className="nav-link"
          style={{ display: 'inline-block', marginBottom: '12px' }}
        >
          ← Back to Find Talent
        </Link>
      )}

      <div className="dashboard-header">
        <h2>{isOwnProfile ? 'My Profile' : 'Student Profile'}</h2>
        <div className="hero-actions">
          {isOwnProfile ? (
            <>
              <Link to="/profile/edit" className="btn btn-primary btn-sm">
                Edit Profile
              </Link>
              <Link to="/gigs/create" className="btn btn-outline btn-sm">
                + Post a Gig
              </Link>
            </>
          ) : (
            <>
              <Link
                to={gigs.length > 0 ? `/gigs/${gigs[0]._id}` : '/gigs'}
                className="btn btn-primary btn-sm"
              >
                Hire Student
              </Link>
            </>
          )}
        </div>
      </div>

      <ProfileCard
        student={student}
        averageRating={averageRating}
        totalReviews={totalReviews}
      />

      <div style={{ marginTop: '28px' }}>
        <h3 style={{ marginBottom: '14px' }}>Gigs Offered ({gigs.length})</h3>
        {gigs.length === 0 ? (
          <div className="card">No gigs published yet.</div>
        ) : (
          <div className="cards-grid">
            {gigs.map((gig) => (
              <GigCard key={gig._id} gig={gig} />
            ))}
          </div>
        )}
      </div>

      <div style={{ marginTop: '28px' }}>
        <h3 style={{ marginBottom: '14px' }}>Reviews ({totalReviews})</h3>
        {reviews.length === 0 ? (
          <div className="card">No reviews received yet.</div>
        ) : (
          <div className="stack-list">
            {reviews.map((rev) => (
              <div key={rev._id} className="card">
                <div className="card-top-row">
                  <strong>{rev.reviewer?.name}</strong>
                  <span className="rating-text">
                    {'★'.repeat(rev.rating)} ({rev.rating}/5)
                  </span>
                </div>
                <p className="meta-small" style={{ marginBottom: '6px' }}>
                  {rev.reviewer?.college}
                </p>
                <p>{rev.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );

  // When rendered directly on /talent/:id, wrap in standard container section;
  // when rendered inside DashboardLayout (/profile), return inner content cleanly.
  return profileIdOverride ? content : <div className="section"><div className="container">{content}</div></div>;
};

export default StudentProfile;
