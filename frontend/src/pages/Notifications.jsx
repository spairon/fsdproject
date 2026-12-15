// pages/Notifications.jsx
// Generates real notifications from the student's live proposals and orders
// and links directly to the relevant Proposal or Order page.

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Notifications = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadActivity = async () => {
      setLoading(true);
      try {
        const [receivedRes, sentRes, ordersRes] = await Promise.all([
          api.get('/proposals/received'),
          api.get('/proposals/my'),
          api.get('/orders/my'),
        ]);

        const list = [];

        receivedRes.data.proposals.forEach((prop) => {
          list.push({
            id: `rec-${prop._id}`,
            title: `Proposal received from ${prop.freelancer?.name || 'a student'}`,
            detail: `For "${prop.requirement?.title}" • Status: ${prop.status}`,
            to: `/proposals/${prop._id}`,
            cta: 'View Proposal',
            date: prop.createdAt,
          });
        });

        sentRes.data.proposals.forEach((prop) => {
          list.push({
            id: `sent-${prop._id}`,
            title: `Your proposal for "${prop.requirement?.title || 'Project'}" is ${prop.status}`,
            detail: `Proposed ₹${prop.proposedPrice} (${prop.deliveryDays} days)`,
            to: `/proposals/${prop._id}`,
            cta: 'View Proposal',
            date: prop.updatedAt || prop.createdAt,
          });
        });

        ordersRes.data.orders.forEach((order) => {
          list.push({
            id: `ord-${order._id}`,
            title: `Order "${order.title}" is ${order.status.replace('_', ' ')}`,
            detail: `Client: ${order.client?.name} • Freelancer: ${order.freelancer?.name}`,
            to: `/orders/${order._id}`,
            cta: 'View Order',
            date: order.updatedAt || order.createdAt,
          });
        });

        list.sort((a, b) => new Date(b.date) - new Date(a.date));
        setItems(list);
      } catch (error) {
        setItems([]);
      } finally {
        setLoading(false);
      }
    };

    loadActivity();
  }, []);

  return (
    <div>
      <div className="dashboard-header">
        <div>
          <h2>Notifications</h2>
          <p className="meta-small">Live updates on your proposals and active project orders.</p>
        </div>
      </div>

      {loading ? (
        <p>Loading notifications...</p>
      ) : items.length === 0 ? (
        <div className="card">
          <p style={{ marginBottom: '12px' }}>No activity notifications yet.</p>
          <Link to="/gigs" className="btn btn-primary btn-sm">
            Explore Gigs
          </Link>
        </div>
      ) : (
        <div className="stack-list">
          {items.map((item) => (
            <div key={item.id} className="card">
              <div className="card-footer-row" style={{ borderTop: 'none', paddingTop: 0 }}>
                <div>
                  <h3 className="card-title" style={{ marginBottom: '4px' }}>
                    {item.title}
                  </h3>
                  <p className="meta-small">{item.detail}</p>
                </div>
                <Link to={item.to} className="btn btn-outline btn-sm">
                  {item.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;
