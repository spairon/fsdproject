// pages/MyOrders.jsx
// Displays all project orders for the logged-in student inside DashboardLayout.

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import OrderCard from '../components/OrderCard';

const MyOrders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const loadOrders = async () => {
    setLoading(true);
    try {
      const response = await api.get('/orders/my');
      setOrders(response.data.orders);
    } catch (err) {
      setFeedback({ type: 'error', text: 'Failed to load orders.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleSubmitWork = async (orderId, data) => {
    try {
      const res = await api.patch(`/orders/${orderId}/submit`, data);
      setFeedback({ type: 'success', text: res.data.message });
      loadOrders();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Could not submit work.',
      });
    }
  };

  const handleCompleteOrder = async (orderId) => {
    try {
      const res = await api.patch(`/orders/${orderId}/complete`);
      setFeedback({ type: 'success', text: res.data.message });
      loadOrders();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Could not complete order.',
      });
    }
  };

  const handleAddReview = async (reviewData) => {
    try {
      const res = await api.post('/reviews', reviewData);
      setFeedback({ type: 'success', text: res.data.message });
      loadOrders();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Could not submit review.',
      });
    }
  };

  return (
    <div>
      <div className="dashboard-header">
        <div>
          <h2>My Orders</h2>
          <p className="meta-small">
            Track active projects, submit work, mark orders completed, and leave reviews.
          </p>
        </div>
      </div>

      {feedback.text && (
        <div className={`alert ${feedback.type === 'error' ? 'alert-error' : 'alert-success'}`}>
          {feedback.text}
        </div>
      )}

      {loading ? (
        <p>Loading orders...</p>
      ) : orders.length === 0 ? (
        <div className="card">
          No orders yet.{' '}
          <Link to="/gigs" style={{ color: 'var(--primary)', fontWeight: 600 }}>
            Explore Gigs
          </Link>{' '}
          or accept a proposal to start a project!
        </div>
      ) : (
        <div className="stack-list">
          {orders.map((order) => (
            <OrderCard
              key={order._id}
              order={order}
              currentUserId={user?._id}
              onSubmitWork={handleSubmitWork}
              onCompleteOrder={handleCompleteOrder}
              onAddReview={handleAddReview}
              showDetailsLink
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
