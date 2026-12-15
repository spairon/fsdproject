// pages/CreateGig.jsx
// Allows a logged-in student to create a new gig or edit an existing gig.

import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api, { CATEGORIES } from '../services/api';

const CreateGig = () => {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Graphic Design',
    price: '',
    deliveryDays: '',
    skills: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isEditMode) return;

    const loadExistingGig = async () => {
      try {
        const response = await api.get(`/gigs/${id}`);
        const gig = response.data.gig;
        setFormData({
          title: gig.title,
          description: gig.description,
          category: gig.category,
          price: gig.price,
          deliveryDays: gig.deliveryDays,
          skills: gig.skills ? gig.skills.join(', ') : '',
        });
      } catch (err) {
        setError('Could not load gig for editing.');
      }
    };
    loadExistingGig();
  }, [id, isEditMode]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      if (isEditMode) {
        await api.put(`/gigs/${id}`, formData);
        navigate(`/gigs/${id}`);
      } else {
        const response = await api.post('/gigs', formData);
        navigate(`/gigs/${response.data.gig._id}`);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save gig.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card" style={{ maxWidth: '600px' }}>
        <h2>{isEditMode ? 'Edit Your Gig' : 'Create a New Gig'}</h2>
        <p className="auth-subtitle">
          List a skill you can offer to fellow students on campus.
        </p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Gig Title *</label>
            <input
              name="title"
              type="text"
              className="form-input"
              placeholder="e.g., I will design a modern logo for your college club"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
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

            <div className="form-group">
              <label className="form-label">Price (₹) *</label>
              <input
                name="price"
                type="number"
                min="1"
                className="form-input"
                placeholder="e.g., 300"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Delivery Days *</label>
              <input
                name="deliveryDays"
                type="number"
                min="1"
                className="form-input"
                placeholder="e.g., 3"
                value={formData.deliveryDays}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Skills / Tools (comma separated)</label>
              <input
                name="skills"
                type="text"
                className="form-input"
                placeholder="e.g., Figma, Canva, Illustrator"
                value={formData.skills}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea
              name="description"
              rows="4"
              className="form-input"
              placeholder="Explain what the student client will receive..."
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={submitting}>
            {submitting ? 'Saving...' : isEditMode ? 'Update Gig' : 'Publish Gig'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateGig;
