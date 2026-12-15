// pages/MyProposals.jsx
// Shows proposals received on your requirements and proposals you sent,
// linking each proposal to Proposal Details and Requirement Details.

import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const MyProposals = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('received');
  const [receivedProposals, setReceivedProposals] = useState([]);
  const [sentProposals, setSentProposals] = useState([]);
  const [postedRequirements, setPostedRequirements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const loadProposals = async () => {
    setLoading(true);
    try {
      const [receivedRes, sentRes, requirementsRes] = await Promise.all([
        api.get('/proposals/received'),
        api.get('/proposals/my'),
        api.get('/requirements'),
      ]);
      setReceivedProposals(receivedRes.data.proposals);
      setSentProposals(sentRes.data.proposals);
      setPostedRequirements(
        requirementsRes.data.requirements.filter(
          (requirement) => requirement.client?._id === user?._id
        )
      );
    } catch (err) {
      setFeedback({ type: 'error', text: 'Failed to load proposals.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProposals();
  }, [user?._id]);

  const handleAccept = async (proposalId) => {
    try {
      const response = await api.patch(`/proposals/${proposalId}/accept`);
      navigate(`/orders/${response.data.order._id}`);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Could not accept proposal.',
      });
    }
  };

  const handleReject = async (proposalId) => {
    try {
      await api.patch(`/proposals/${proposalId}/reject`);
      setFeedback({ type: 'success', text: 'Proposal rejected.' });
      loadProposals();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Could not reject proposal.',
      });
    }
  };

  return (
    <div>
      <div className="dashboard-header">
        <div>
          <h2>My Proposals</h2>
          <p className="meta-small">Manage applications received on your posts and proposals you sent.</p>
        </div>
        <div className="hero-actions">
          <button
            type="button"
            className={`btn btn-sm ${activeTab === 'received' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setActiveTab('received')}
          >
            Received ({receivedProposals.length})
          </button>
          <button
            type="button"
            className={`btn btn-sm ${activeTab === 'sent' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setActiveTab('sent')}
          >
            Sent ({sentProposals.length})
          </button>
          <button
            type="button"
            className={`btn btn-sm ${activeTab === 'posted' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setActiveTab('posted')}
          >
            Posted ({postedRequirements.length})
          </button>
        </div>
      </div>

      {feedback.text && (
        <div className={`alert ${feedback.type === 'error' ? 'alert-error' : 'alert-success'}`}>
          {feedback.text}
        </div>
      )}

      {loading ? (
        <p>Loading proposals...</p>
      ) : activeTab === 'received' ? (
        receivedProposals.length === 0 ? (
          <div className="card">
            No proposals received yet.{' '}
            <Link to="/requirements/create" style={{ color: 'var(--primary)', fontWeight: 600 }}>
              Post a requirement
            </Link>{' '}
            to receive offers!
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
                <h3>For: {prop.requirement?.title}</h3>
                <p className="meta-small" style={{ marginBottom: '10px' }}>
                  Applicant:{' '}
                  <Link to={`/talent/${prop.freelancer?._id}`} style={{ fontWeight: 600 }}>
                    {prop.freelancer?.name}
                  </Link>{' '}
                  ({prop.freelancer?.college})
                </p>
                <p style={{ marginBottom: '14px' }}>{prop.coverLetter}</p>

                <div className="hero-actions">
                  <Link to={`/proposals/${prop._id}`} className="btn btn-outline btn-sm">
                    View Details
                  </Link>
                  {prop.status === 'pending' && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleAccept(prop._id)}
                        className="btn btn-primary btn-sm"
                      >
                        Accept Proposal
                      </button>
                      <button
                        type="button"
                        onClick={() => handleReject(prop._id)}
                        className="btn btn-danger btn-sm"
                      >
                        Reject Proposal
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )
      ) : activeTab === 'sent' ? (
        sentProposals.length === 0 ? (
          <div className="card">
            You haven&apos;t sent any proposals yet.{' '}
            <Link to="/gigs" style={{ color: 'var(--primary)', fontWeight: 600 }}>
              Browse Gigs
            </Link>
            .
          </div>
        ) : (
          <div className="stack-list">
            {sentProposals.map((prop) => (
              <div key={prop._id} className="card">
                <div className="card-top-row">
                  <span className={`badge badge-${prop.status}`}>{prop.status}</span>
                  <span className="price-tag">
                    ₹{prop.proposedPrice} • {prop.deliveryDays} day(s)
                  </span>
                </div>
                <h3>{prop.requirement?.title || 'Requirement'}</h3>
                <p className="meta-small" style={{ marginBottom: '10px' }}>
                  Client: {prop.requirement?.client?.name} ({prop.requirement?.client?.college})
                </p>
                <p style={{ marginBottom: '14px' }}>{prop.coverLetter}</p>
                <Link to={`/proposals/${prop._id}`} className="btn btn-outline btn-sm">
                  Proposal Details
                </Link>
              </div>
            ))}
          </div>
        )
      ) : postedRequirements.length === 0 ? (
        <div className="card">
          You haven&apos;t posted any requirements yet.{' '}
          <Link
            to="/requirements/create"
            style={{ color: 'var(--primary)', fontWeight: 600 }}
          >
            Post a requirement
          </Link>
          .
        </div>
      ) : (
        <div className="stack-list">
          {postedRequirements.map((requirement) => (
            <div key={requirement._id} className="card">
              <div className="card-top-row">
                <span className={`badge badge-${requirement.status || 'open'}`}>
                  {requirement.status || 'open'}
                </span>
                <span className="price-tag">₹{requirement.budget}</span>
              </div>
              <h3>{requirement.title}</h3>
              <p className="meta-small" style={{ marginBottom: '10px' }}>
                {requirement.category} • {requirement.deadlineDays} day(s)
              </p>
              <p style={{ marginBottom: '14px' }}>{requirement.description}</p>
              <Link
                to={`/requirements/${requirement._id}`}
                className="btn btn-outline btn-sm"
              >
                View Requirement
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyProposals;
