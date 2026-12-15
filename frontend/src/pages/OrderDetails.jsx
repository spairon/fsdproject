// pages/OrderDetails.jsx
// Displays full details for a single Order using the OrderCard component.

import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import OrderCard from '../components/OrderCard';

const OrderDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const loadOrder = async () => {
    setLoading(true);
    try {
      const response = await api.get('/orders/my');
      const found = response.data.orders.find((item) => item._id === id);
      if (!found) {
        setFeedback({ type: 'error', text: 'Order not found.' });
      }
      setOrder(found || null);
    } catch (err) {
      setFeedback({ type: 'error', text: 'Failed to load order details.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrder();
  }, [id]);

  const handleSubmitWork = async (orderId, data) => {
    try {
      const res = await api.patch(`/orders/${orderId}/submit`, data);
      setFeedback({ type: 'success', text: res.data.message });
      loadOrder();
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
      loadOrder();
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
      loadOrder();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Could not submit review.',
      });
    }
  };

  return (
    <div>
      <Link
        to="/orders"
        className="nav-link"
        style={{ display: 'inline-block', marginBottom: '12px' }}
      >
        ← Back to My Orders
      </Link>

      {feedback.text && (
        <div className={`alert ${feedback.type === 'error' ? 'alert-error' : 'alert-success'}`}>
          {feedback.text}
        </div>
      )}

      {loading ? (
        <p>Loading order details...</p>
      ) : order ? (
        <OrderCard
          order={order}
          currentUserId={user?._id}
          onSubmitWork={handleSubmitWork}
          onCompleteOrder={handleCompleteOrder}
          onAddReview={handleAddReview}
        />
      ) : null}
    </div>
  );
};

export default OrderDetails;
