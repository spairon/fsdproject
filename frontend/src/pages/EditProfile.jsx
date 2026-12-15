// pages/EditProfile.jsx
// Lets the logged-in student update their college, department, year, bio, skills, and profile picture URL.

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const EditProfile = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    college: user?.college || '',
    department: user?.department || '',
    year: user?.year || '',
    bio: user?.bio || '',
    skills: user?.skills ? user.skills.join(', ') : '',
    profilePicture: user?.profilePicture || '',
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSaving(true);

    try {
      const response = await api.put('/users/profile', formData);
      updateUser(response.data.user);
      navigate('/profile');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card" style={{ maxWidth: '600px' }}>
        <h2>Edit Student Profile</h2>
        <p className="auth-subtitle">
          Add your skills and bio so fellow students know what you are great at.
        </p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input
              name="name"
              type="text"
              className="form-input"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">College / University *</label>
            <input
              name="college"
              type="text"
              className="form-input"
              value={formData.college}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Department</label>
              <input
                name="department"
                type="text"
                className="form-input"
                value={formData.department}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Year of Study</label>
              <select
                name="year"
                className="form-input"
                value={formData.year}
                onChange={handleChange}
              >
                <option value="">Select year</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
                <option value="Postgraduate">Postgraduate</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Skills (comma separated)</label>
            <input
              name="skills"
              type="text"
              className="form-input"
              placeholder="e.g., React, Figma, Video Editing, Python"
              value={formData.skills}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Bio</label>
            <textarea
              name="bio"
              rows="3"
              className="form-input"
              placeholder="Tell classmates about your experience and interests..."
              value={formData.bio}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Profile Picture URL (optional)</label>
            <input
              name="profilePicture"
              type="text"
              className="form-input"
              placeholder="https://..."
              value={formData.profilePicture}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={saving}>
            {saving ? 'Saving Profile...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
