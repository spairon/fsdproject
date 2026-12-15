// pages/Dashboard.jsx
// Student dashboard overview rendered inside DashboardLayout.
// Displays live stats, quick action links, ProfileCard, and the student's published gigs.

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import ProfileCard from '../components/ProfileCard';
import GigCard from '../components/GigCard';

const Dashboard = () => {
  const { user } = useAuth();
  const [myGigs, setMyGigs] = useState([]);
  const [stats, setStats] = useState({ gigs: 0, orders: 0, receivedProposals: 0 });
  const [ratingInfo, setRatingInfo] = useState({ averageRating: 0, totalReviews: 0 });

  useEffect(() => {
    if (!user) return;

    const loadDashboardData = async () => {
      try {
        const [gigsRes, ordersRes, proposalsRes, profileRes] = await Promise.all([
          api.get('/gigs', { params: { freelancer: user._id } }),
          api.get('/orders/my'),
          api.get('/proposals/received'),
          api.get(`/users/${user._id}`),
        ]);

        setMyGigs(gigsRes.data.gigs);
        setStats({
          gigs: gigsRes.data.gigs.length,
          orders: ordersRes.data.orders.length,
          receivedProposals: proposalsRes.data.proposals.length,
        });
        setRatingInfo({
          averageRating: profileRes.data.averageRating,
          totalReviews: profileRes.data.totalReviews,
        });
      } catch (err) {
        // Ignore non-critical dashboard summary errors
      }
    };

    loadDashboardData();
  }, [user]);

  if (!user) return null;

  return (
    <div>
      <div className="dashboard-header">
        <div>
          <h2>Welcome, {user.name}</h2>
          <p className="meta-small">Manage your gigs, proposals, orders, and student profile.</p>
        </div>
        <div className="hero-actions">
          <Link to="/profile/edit" className="btn btn-outline btn-sm">
            Edit Profile
          </Link>
          <Link to="/gigs/create" className="btn btn-primary btn-sm">
            + Post a Gig
          </Link>
          <Link to="/requirements/create" className="btn btn-primary btn-sm">
            + Post a Requirement
          </Link>
        </div>
      </div>

      <div className="cards-grid" style={{ marginBottom: '24px' }}>
        <Link to="/dashboard/gigs" className="card stat-card-link">
          <div className="info-label">My Gigs</div>
          <h2 style={{ marginTop: '6px' }}>{stats.gigs}</h2>
        </Link>
        <Link to="/proposals" className="card stat-card-link">
          <div className="info-label">Received Proposals</div>
          <h2 style={{ marginTop: '6px' }}>{stats.receivedProposals}</h2>
        </Link>
        <Link to="/orders" className="card stat-card-link">
          <div className="info-label">My Orders</div>
          <h2 style={{ marginTop: '6px' }}>{stats.orders}</h2>
        </Link>
      </div>

      <ProfileCard
        student={user}
        averageRating={ratingInfo.averageRating}
        totalReviews={ratingInfo.totalReviews}
      />

      <div style={{ marginTop: '28px' }}>
        <div className="dashboard-header" style={{ marginBottom: '14px' }}>
          <h3>Your Published Gigs</h3>
          <Link to="/dashboard/gigs" className="nav-link">
            Manage All →
          </Link>
        </div>
        {myGigs.length === 0 ? (
          <div className="card">
            You haven&apos;t created any gigs yet.{' '}
            <Link to="/gigs/create" style={{ color: 'var(--primary)', fontWeight: 600 }}>
              Post your first gig
            </Link>
            .
          </div>
        ) : (
          <div className="cards-grid">
            {myGigs.map((gig) => (
              <GigCard key={gig._id} gig={gig} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
