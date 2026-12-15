// pages/ProposalDetails.jsx
// Shows full details of one proposal and lets the client accept (creating an Order) or reject it.

import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const ProposalDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [proposal, setProposal] = useState(null);
  const [role, setRole] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const findProposal = async () => {
      setLoading(true);
      try {
        const [receivedRes, sentRes] = await Promise.all([
          api.get('/proposals/received'),
          api.get('/proposals/my'),
        ]);

        const inReceived = receivedRes.data.proposals.find((p) => p._id === id);
        if (inReceived) {
          setProposal(inReceived);
          setRole('client');
          return;
        }

        const inSent = sentRes.data.proposals.find((p) => p._id === id);
        if (inSent) {
          setProposal(inSent);
          setRole('freelancer');
          return;
        }

        setError('Proposal not found.');
      } catch (err) {
        setError('Could not load proposal details.');
      } finally {
        setLoading(false);
      }
    };

    if (user) findProposal();
  }, [id, user]);

  const handleAccept = async () => {
    try {
      const response = await api.patch(`/proposals/${proposal._id}/accept`);
      navigate(`/orders/${response.data.order._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not accept proposal.');
    }
  };

  const handleReject = async () => {
    try {
      await api.patch(`/proposals/${proposal._id}/reject`);
      setProposal((prev) => ({ ...prev, status: 'rejected' }));
    } catch (err) {
      setError(err.response?.data?.message || 'Could not reject proposal.');
    }
  };

  if (loading) return <p>Loading proposal details...</p>;
  if (error || !proposal) {
    return (
      <div>
        <div className="alert alert-error">{error || 'Proposal not found.'}</div>
        <Link to="/proposals" className="btn btn-outline btn-sm">
          Back to My Proposals
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link
        to="/proposals"
        className="nav-link"
        style={{ display: 'inline-block', marginBottom: '12px' }}
      >
        ← Back to My Proposals
      </Link>

      <div className="card">
        <div className="card-top-row">
          <span className={`badge badge-${proposal.status}`}>{proposal.status}</span>
          <span className="price-tag">
            ₹{proposal.proposedPrice} • {proposal.deliveryDays} day(s)
          </span>
        </div>

        <h2 style={{ marginBottom: '8px' }}>
          Proposal for: {proposal.requirement?.title || 'Requirement'}
        </h2>

        {proposal.requirement?._id && (
          <p className="meta-small" style={{ marginBottom: '14px' }}>
            <Link to={`/requirements/${proposal.requirement._id}`} style={{ color: 'var(--primary)', fontWeight: 600 }}>
              View Requirement Details →
            </Link>
          </p>
        )}

        {role === 'client' && proposal.freelancer && (
          <p className="meta-small" style={{ marginBottom: '14px' }}>
            Submitted by:{' '}
            <Link to={`/talent/${proposal.freelancer._id}`} style={{ fontWeight: 600 }}>
              {proposal.freelancer.name}
            </Link>{' '}
            ({proposal.freelancer.college})
          </p>
        )}

        <div className="info-box" style={{ marginBottom: '16px' }}>
          <div className="info-label">Cover Letter</div>
          <p style={{ marginTop: '6px' }}>{proposal.coverLetter}</p>
        </div>

        {role === 'client' && proposal.status === 'pending' && (
          <div className="hero-actions">
            <button type="button" onClick={handleAccept} className="btn btn-primary btn-sm">
              Accept Proposal &amp; Create Order
            </button>
            <button type="button" onClick={handleReject} className="btn btn-danger btn-sm">
              Reject Proposal
            </button>
          </div>
        )}

        {proposal.status === 'accepted' && (
          <Link to="/orders" className="btn btn-primary btn-sm">
            View Created Order in My Orders →
          </Link>
        )}
      </div>
    </div>
  );
};

export default ProposalDetails;
