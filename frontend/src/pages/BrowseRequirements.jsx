// pages/BrowseRequirements.jsx
// Lists posted requirements, lets users search/filter, and allows freelancers to apply with a proposal.

import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';

const BrowseRequirements = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [requirements, setRequirements] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [activeReqId, setActiveReqId] = useState(null);
  const [proposalForm, setProposalForm] = useState({
    coverLetter: '',
    proposedPrice: '',
    deliveryDays: '',
  });
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const loadRequirements = async () => {
    setLoading(true);
    try {
      const response = await api.get('/requirements', {
        params: {
          search: search.trim() || undefined,
          category: category !== 'All' ? category : undefined,
        },
      });
      setRequirements(response.data.requirements);
    } catch (err) {
      setFeedback({ type: 'error', text: 'Failed to load requirements.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequirements();
  }, [search, category]);

  const handleOpenApply = (requirement) => {
    if (!user) {
      navigate('/login');
      return;
    }
    setFeedback({ type: '', text: '' });
    setActiveReqId(requirement._id);
    setProposalForm({
      coverLetter: '',
      proposedPrice: requirement.budget,
      deliveryDays: requirement.deadlineDays,
    });
  };

  const handleSubmitProposal = async (event, requirementId) => {
    event.preventDefault();
    setFeedback({ type: '', text: '' });
    try {
      await api.post('/proposals', {
        requirementId,
        ...proposalForm,
      });
      setActiveReqId(null);
      setFeedback({
        type: 'success',
        text: 'Proposal submitted! You can track it on your Proposals page.',
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Could not submit proposal.',
      });
    }
  };

  const handleDeleteRequirement = async (reqId) => {
    if (!window.confirm('Delete this requirement?')) return;
    try {
      await api.delete(`/requirements/${reqId}`);
      loadRequirements();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Failed to delete requirement.',
      });
    }
  };

  return (
    <div className="section">
      <div className="container">
        <div className="dashboard-header">
          <div>
            <h2>Campus Requests</h2>
            <p className="meta-small">Browse work posted by students, view details, or apply with a proposal.</p>
          </div>
          <Link to="/requirements/create" className="btn btn-primary">
            + Post a Requirement
          </Link>
        </div>

        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search requirements (e.g., Logo, Website, Notes)..."
        />

        <CategoryFilter selectedCategory={category} onSelect={setCategory} />

        {feedback.text && (
          <div className={`alert ${feedback.type === 'error' ? 'alert-error' : 'alert-success'}`}>
            {feedback.text}
          </div>
        )}

        {loading ? (
          <p>Loading requirements...</p>
        ) : requirements.length === 0 ? (
          <div className="card" style={{ textAlign: 'center' }}>
            <p>No requirements posted matching your filters yet.</p>
          </div>
        ) : (
          <div className="stack-list">
            {requirements.map((req) => {
              const isOwner = user && req.client?._id === user._id;
              return (
                <div key={req._id} className="card">
                  <div className="card-top-row">
                    <div className="nav-links">
                      <span className="badge badge-blue">{req.category}</span>
                      <span className={`badge badge-${req.status}`}>{req.status}</span>
                    </div>
                    <span className="price-tag">Budget: ₹{req.budget}</span>
                  </div>

                  <h3 className="card-title">{req.title}</h3>
                  <p className="card-desc">{req.description}</p>

                  {req.skills && req.skills.length > 0 && (
                    <div className="tag-list">
                      {req.skills.map((skill) => (
                        <span key={skill} className="tag-chip">
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="card-footer-row">
                    <div className="meta-small">
                      Posted by{' '}
                      <Link to={`/talent/${req.client?._id}`} style={{ fontWeight: 600 }}>
                        {req.client?.name}
                      </Link>{' '}
                      ({req.client?.college}) • Deadline: {req.deadlineDays} day(s)
                    </div>

                    <div className="hero-actions" style={{ gap: '8px' }}>
                      <Link to={`/requirements/${req._id}`} className="btn btn-outline btn-sm">
                        View Details
                      </Link>
                      {isOwner ? (
                        req.status === 'open' && (
                          <button
                            type="button"
                            onClick={() => handleDeleteRequirement(req._id)}
                            className="btn btn-danger btn-sm"
                          >
                            Delete
                          </button>
                        )
                      ) : (
                        req.status === 'open' && (
                          <button
                            type="button"
                            onClick={() => handleOpenApply(req)}
                            className="btn btn-primary btn-sm"
                          >
                            Apply Now
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  {activeReqId === req._id && (
                    <form
                      onSubmit={(e) => handleSubmitProposal(e, req._id)}
                      className="inline-form"
                    >
                      <h4 style={{ marginBottom: '10px' }}>Submit Your Proposal</h4>
                      <div className="form-row">
                        <div className="form-group">
                          <label className="form-label">Your Price (₹)</label>
                          <input
                            type="number"
                            min="1"
                            className="form-input"
                            value={proposalForm.proposedPrice}
                            onChange={(e) =>
                              setProposalForm((p) => ({ ...p, proposedPrice: e.target.value }))
                            }
                            required
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Delivery Days</label>
                          <input
                            type="number"
                            min="1"
                            className="form-input"
                            value={proposalForm.deliveryDays}
                            onChange={(e) =>
                              setProposalForm((p) => ({ ...p, deliveryDays: e.target.value }))
                            }
                            required
                          />
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Why should the student hire you?</label>
                        <textarea
                          rows="3"
                          className="form-input"
                          placeholder="Describe your relevant experience or share a sample idea..."
                          value={proposalForm.coverLetter}
                          onChange={(e) =>
                            setProposalForm((p) => ({ ...p, coverLetter: e.target.value }))
                          }
                          required
                        />
                      </div>
                      <div className="hero-actions">
                        <button type="submit" className="btn btn-primary btn-sm">
                          Send Proposal
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveReqId(null)}
                          className="btn btn-outline btn-sm"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default BrowseRequirements;
