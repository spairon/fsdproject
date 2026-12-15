// pages/PostRequirement.jsx
// Allows a student client to post a work requirement so freelancers can submit proposals.

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { CATEGORIES } from '../services/api';

const PostRequirement = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Graphic Design',
    budget: '',
    deadlineDays: '',
    skills: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const response = await api.post('/requirements', formData);
      navigate(`/requirements/${response.data.requirement._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to post requirement.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card" style={{ maxWidth: '600px' }}>
        <h2>Post a Work Requirement</h2>
        <p className="auth-subtitle">
          Describe what you need built or designed, and receive proposals from skilled students.
        </p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Requirement Title *</label>
            <input
              name="title"
              type="text"
              className="form-input"
              placeholder="e.g., Need a logo for TechFest 2026"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Category *</label>
            <select
              name="category"
              className="form-input"
              value={formData.category}
              onChange={handleChange}
            >
              {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Budget (₹) *</label>
              <input
                name="budget"
                type="number"
                min="1"
                className="form-input"
                placeholder="e.g., 500"
                value={formData.budget}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Deadline (Days) *</label>
              <input
                name="deadlineDays"
                type="number"
                min="1"
                className="form-input"
                placeholder="e.g., 5"
                value={formData.deadlineDays}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Skills Needed (comma separated, optional)</label>
            <input
              name="skills"
              type="text"
              className="form-input"
              placeholder="e.g., React, Figma, Canva"
              value={formData.skills}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Project Details *</label>
            <textarea
              name="description"
              rows="4"
              className="form-input"
              placeholder="Describe style preferences, deliverables, and expectations..."
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={submitting}>
            {submitting ? 'Posting...' : 'Post Requirement'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PostRequirement;
