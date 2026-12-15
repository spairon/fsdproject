// pages/RequirementDetails.jsx
// Shows full details of a requirement.
// Clients who posted the requirement see incoming student requests/proposals right here and can Accept/Reject them.
// Other students can submit a proposal directly from this page.

import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const RequirementDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [requirement, setRequirement] = useState(null);
  const [receivedProposals, setReceivedProposals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [proposalForm, setProposalForm] = useState({
    coverLetter: '',
    proposedPrice: '',
    deliveryDays: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const loadRequirementAndRequests = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/requirements/${id}`);
      const reqData = response.data.requirement;
      setRequirement(reqData);
      setProposalForm({
        coverLetter: '',
        proposedPrice: reqData.budget,
        deliveryDays: reqData.deadlineDays,
      });

      // If the logged-in user is the client who posted this requirement, load student proposals for it
      if (user && reqData.client?._id === user._id) {
        const propRes = await api.get('/proposals/received');
        const matching = propRes.data.proposals.filter(
          (item) => item.requirement?._id === reqData._id
        );
        setReceivedProposals(matching);
      }
    } catch (err) {
      setError('Requirement not found.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequirementAndRequests();
  }, [id, user]);

  const handleApplySubmit = async (event) => {
    event.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const response = await api.post('/proposals', {
        requirementId: requirement._id,
        ...proposalForm,
      });
      navigate(`/proposals/${response.data.proposal._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not submit proposal.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAcceptProposal = async (proposalId) => {
    try {
      const response = await api.patch(`/proposals/${proposalId}/accept`);
      navigate(`/orders/${response.data.order._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not accept proposal.');
    }
  };

  const handleRejectProposal = async (proposalId) => {
    try {
      await api.patch(`/proposals/${proposalId}/reject`);
      loadRequirementAndRequests();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not reject proposal.');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this requirement?')) return;
    try {
      await api.delete(`/requirements/${requirement._id}`);
      navigate('/requirements');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete requirement.');
    }
  };

  if (loading) return <div className="section container">Loading requirement details...</div>;
  if (error && !requirement) {
    return (
      <div className="section container">
        <div className="alert alert-error">{error}</div>
        <Link to="/requirements" className="btn btn-outline">
          Back to Gigs
        </Link>
      </div>
    );
  }

  const isOwner = user && requirement.client?._id === user._id;

  return (
    <div className="section">
      <div className="container" style={{ maxWidth: '860px' }}>
        <Link
          to="/gigs"
          className="nav-link"
          style={{ display: 'inline-block', marginBottom: '14px' }}
        >
          ← Back to Gigs and Campus Requests
        </Link>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="card" style={{ marginBottom: '24px' }}>
          <div className="card-top-row">
            <div className="nav-links">
              <span className="badge badge-blue">{requirement.category}</span>
              <span className={`badge badge-${requirement.status}`}>{requirement.status}</span>
            </div>
            <span className="price-tag">Budget: ₹{requirement.budget}</span>
          </div>

          <h2 style={{ marginBottom: '8px' }}>{requirement.title}</h2>
          <p className="meta-small" style={{ marginBottom: '16px' }}>
            Posted by{' '}
            <Link to={`/talent/${requirement.client?._id}`} style={{ fontWeight: 600 }}>
              {requirement.client?.name}
            </Link>{' '}
            ({requirement.client?.college}) • Deadline: {requirement.deadlineDays} day(s)
          </p>

          <p style={{ whiteSpace: 'pre-line', marginBottom: '16px' }}>{requirement.description}</p>

          {requirement.skills && requirement.skills.length > 0 && (
            <div className="tag-list" style={{ marginBottom: '18px' }}>
              {requirement.skills.map((skill) => (
                <span key={skill} className="tag-chip">
                  {skill}
                </span>
              ))}
            </div>
          )}

          {isOwner && requirement.status === 'open' && (
            <div className="hero-actions">
              <button type="button" onClick={handleDelete} className="btn btn-danger btn-sm">
                Delete Requirement
              </button>
            </div>
          )}

          {!isOwner && requirement.status === 'open' && (
            <div className="inline-form">
              <h3 style={{ marginBottom: '10px' }}>Apply &amp; Send Request to Client</h3>
              {!user ? (
                <div>
                  <p className="meta-small" style={{ marginBottom: '10px' }}>
                    Please log in with your student account to apply for this requirement.
                  </p>
                  <Link to="/login/student" className="btn btn-primary btn-sm">
                    Login to Apply
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit}>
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
                    <label className="form-label">Your Pitch / Message</label>
                    <textarea
                      rows="3"
                      className="form-input"
                      placeholder="Explain how you will complete this project..."
                      value={proposalForm.coverLetter}
                      onChange={(e) =>
                        setProposalForm((p) => ({ ...p, coverLetter: e.target.value }))
                      }
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-primary" disabled={submitting}>
                    {submitting ? 'Sending Request...' : 'Submit Proposal'}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        {/* Client View: Incoming Student Requests / Proposals for This Requirement */}
        {isOwner && (
          <div>
            <div className="dashboard-header" style={{ marginBottom: '14px' }}>
              <h3>Student Requests Received ({receivedProposals.length})</h3>
              <Link to="/proposals" className="nav-link">
                All Proposals →
              </Link>
            </div>

            {receivedProposals.length === 0 ? (
              <div className="card">
                No students have submitted a request yet. Once students apply, their proposals will appear right here for you to accept or reject.
              </div>
            ) : (
              <div className="stack-list">
                {receivedProposals.map((prop) => (
                  <div key={prop._id} className="card">
                    <div className="card-top-row">
                      <span className={`badge badge-${prop.status}`}>{prop.status}</span>
                      <span className="price-tag">
                        ₹{prop.proposedPrice} • {prop.deliveryDays} day(s)
                      </span>
                    </div>
                    <p className="meta-small" style={{ marginBottom: '8px' }}>
                      From:{' '}
                      <Link to={`/talent/${prop.freelancer?._id}`} style={{ fontWeight: 600 }}>
                        {prop.freelancer?.name}
                      </Link>{' '}
                      ({prop.freelancer?.college})
                    </p>
                    <p style={{ marginBottom: '14px' }}>{prop.coverLetter}</p>

                    <div className="hero-actions">
                      <Link to={`/proposals/${prop._id}`} className="btn btn-outline btn-sm">
                        Proposal Details
                      </Link>
                      {prop.status === 'pending' && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleAcceptProposal(prop._id)}
                            className="btn btn-primary btn-sm"
                          >
                            Accept &amp; Create Order
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRejectProposal(prop._id)}
                            className="btn btn-danger btn-sm"
                          >
                            Reject
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default RequirementDetails;
