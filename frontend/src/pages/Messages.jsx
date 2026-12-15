// pages/Messages.jsx
// Student messaging hub showing active order/proposal contacts and selected talent profile.
// Clearly indicates real-time chat is coming soon without creating fake message delivery.

import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../services/api';

const Messages = () => {
  const [searchParams] = useSearchParams();
  const targetUserId = searchParams.get('to');

  const [targetStudent, setTargetStudent] = useState(null);
  const [contacts, setContacts] = useState([]);
  const [draftText, setDraftText] = useState('');

  useEffect(() => {
    const loadData = async () => {
      try {
        if (targetUserId) {
          const res = await api.get(`/users/${targetUserId}`);
          setTargetStudent(res.data.student);
        }
        const ordersRes = await api.get('/orders/my');
        const seen = new Map();
        ordersRes.data.orders.forEach((order) => {
          if (order.client?._id) seen.set(order.client._id, order.client);
          if (order.freelancer?._id) seen.set(order.freelancer._id, order.freelancer);
        });
        setContacts(Array.from(seen.values()));
      } catch (error) {
        // Non-blocking fallback
      }
    };
    loadData();
  }, [targetUserId]);

  return (
    <div>
      <div className="dashboard-header">
        <div>
          <h2>Messages</h2>
          <p className="meta-small">Connect with student freelancers and clients you collaborate with.</p>
        </div>
      </div>

      <div className="alert alert-success">
        <strong>Real-Time In-App Chat (Coming Soon):</strong> Live Socket.IO messaging is planned
        as a future enhancement. For now, you can view student profiles and campus contact emails
        directly below or through your active orders.
      </div>

      {targetStudent && (
        <div className="card" style={{ marginBottom: '20px' }}>
          <h3 style={{ marginBottom: '6px' }}>Selected Student: {targetStudent.name}</h3>
          <p className="meta-small" style={{ marginBottom: '10px' }}>
            {targetStudent.college} • Email: <strong>{targetStudent.email}</strong>
          </p>
          <Link to={`/talent/${targetStudent._id}`} className="btn btn-outline btn-sm">
            View Student Profile
          </Link>
        </div>
      )}

      <div className="card" style={{ marginBottom: '20px' }}>
        <h3 style={{ marginBottom: '10px' }}>Message Composer (Preview)</h3>
        <textarea
          rows="3"
          className="form-input"
          placeholder="Real-time messaging will be enabled in a future update..."
          value={draftText}
          onChange={(e) => setDraftText(e.target.value)}
        />
        <div style={{ marginTop: '12px' }}>
          <button type="button" className="btn btn-primary btn-sm" disabled>
            Send Message (Coming Soon)
          </button>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '12px' }}>Recent Order Contacts</h3>
        {contacts.length === 0 ? (
          <p className="meta-small">
            No active order contacts yet.{' '}
            <Link to="/talent" style={{ color: 'var(--primary)', fontWeight: 600 }}>
              Find Talent
            </Link>{' '}
            or{' '}
            <Link to="/gigs" style={{ color: 'var(--primary)', fontWeight: 600 }}>
              Explore Gigs
            </Link>{' '}
            to start a project.
          </p>
        ) : (
          <div className="stack-list">
            {contacts.map((person) => (
              <div key={person._id} className="card-footer-row" style={{ borderTop: 'none', paddingTop: 0 }}>
                <div>
                  <strong>{person.name}</strong>
                  <div className="meta-small">{person.email}</div>
                </div>
                <Link to={`/talent/${person._id}`} className="btn btn-outline btn-sm">
                  View Profile
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Messages;
