// pages/Settings.jsx
// Student account settings page showing account info and shortcuts to Edit Profile and Logout.

import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Settings = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  if (!user) return null;

  return (
    <div>
      <div className="dashboard-header">
        <div>
          <h2>Account Settings</h2>
          <p className="meta-small">Manage your CampusGigs student account and preferences.</p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '20px' }}>
        <h3 style={{ marginBottom: '12px' }}>Account Summary</h3>
        <div className="info-grid">
          <div className="info-box">
            <div className="info-label">Account Holder</div>
            <div className="info-value">{user.name}</div>
          </div>
          <div className="info-box">
            <div className="info-label">Email</div>
            <div className="info-value">{user.email}</div>
          </div>
          <div className="info-box">
            <div className="info-label">College</div>
            <div className="info-value">{user.college}</div>
          </div>
          <div className="info-box">
            <div className="info-label">Account Capabilities</div>
            <div className="info-value">Both Freelancer &amp; Client (Single Account)</div>
          </div>
        </div>

        <div className="hero-actions" style={{ marginTop: '18px' }}>
          <Link to="/profile/edit" className="btn btn-primary btn-sm">
            Edit Profile &amp; Skills
          </Link>
          <Link to="/profile" className="btn btn-outline btn-sm">
            View My Profile
          </Link>
          <button type="button" onClick={handleLogout} className="btn btn-danger btn-sm">
            Logout
          </button>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '6px' }}>Email Alerts &amp; Password Reset</h3>
        <p className="meta-small">
          Email notification preferences and password reset via Nodemailer are planned for a future update.
        </p>
      </div>
    </div>
  );
};

export default Settings;
