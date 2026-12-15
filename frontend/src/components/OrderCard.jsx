// components/OrderCard.jsx
// Reusable card displaying an active or completed order, with role-specific actions:
// Freelancers can submit work; Clients can mark orders completed and leave a review.

import { useState } from 'react';
import { Link } from 'react-router-dom';

const OrderCard = ({
  order,
  currentUserId,
  onSubmitWork,
  onCompleteOrder,
  onAddReview,
  showDetailsLink = true,
}) => {
  const isFreelancer = order.freelancer?._id === currentUserId;
  const isClient = order.client?._id === currentUserId;

  const [submissionNote, setSubmissionNote] = useState('');
  const [submissionLink, setSubmissionLink] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleWorkSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    await onSubmitWork(order._id, { submissionNote, submissionLink });
    setSubmitting(false);
  };

  const handleReviewSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    await onAddReview({ orderId: order._id, rating, comment });
    setSubmitting(false);
  };

  return (
    <div className="card">
      <div className="card-top-row">
        <span className={`badge badge-${order.status}`}>{order.status.replace('_', ' ')}</span>
        <div className="hero-actions" style={{ gap: '10px', alignItems: 'center' }}>
          <span className="price-tag">₹{order.price}</span>
          {showDetailsLink && (
            <Link to={`/orders/${order._id}`} className="btn btn-outline btn-sm">
              Order Details
            </Link>
          )}
        </div>
      </div>

      <h3 className="card-title">{order.title}</h3>
      <p className="card-desc">{order.description}</p>

      <div className="info-grid" style={{ marginTop: '12px' }}>
        <div className="info-box">
          <div className="info-label">Client</div>
          <div className="info-value">
            <Link to={`/talent/${order.client?._id}`}>{order.client?.name}</Link>
          </div>
        </div>
        <div className="info-box">
          <div className="info-label">Freelancer</div>
          <div className="info-value">
            <Link to={`/talent/${order.freelancer?._id}`}>{order.freelancer?.name}</Link>
          </div>
        </div>
      </div>

      {/* Show submitted work details if freelancer already delivered */}
      {order.submissionNote && (
        <div className="alert alert-success" style={{ marginTop: '14px', marginBottom: 0 }}>
          <strong>Delivered Work:</strong> {order.submissionNote}
          {order.submissionLink && (
            <div style={{ marginTop: '4px' }}>
              Link:{' '}
              <a href={order.submissionLink} target="_blank" rel="noreferrer">
                {order.submissionLink}
              </a>
            </div>
          )}
        </div>
      )}

      {/* Freelancer action: Submit work when order is in progress or re-submit before completion */}
      {isFreelancer && order.status !== 'completed' && (
        <form onSubmit={handleWorkSubmit} className="inline-form">
          <h4 style={{ marginBottom: '8px' }}>
            {order.status === 'submitted' ? 'Update Submitted Work' : 'Submit Completed Work'}
          </h4>
          <div className="form-group">
            <input
              type="text"
              className="form-input"
              placeholder="Delivery note (e.g., Logo files ready in Drive)"
              value={submissionNote}
              onChange={(e) => setSubmissionNote(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <input
              type="text"
              className="form-input"
              placeholder="Work link (Google Drive, GitHub, Figma - optional)"
              value={submissionLink}
              onChange={(e) => setSubmissionLink(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary btn-sm" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit Work'}
          </button>
        </form>
      )}

      {/* Client action: Mark project completed */}
      {isClient && order.status !== 'completed' && (
        <div style={{ marginTop: '14px' }}>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onCompleteOrder(order._id)}
          >
            Mark Order as Completed
          </button>
        </div>
      )}

      {/* Client action: Add rating after order is completed */}
      {isClient && order.status === 'completed' && !order.review && (
        <form onSubmit={handleReviewSubmit} className="inline-form">
          <h4 style={{ marginBottom: '8px' }}>Leave a Review for {order.freelancer?.name}</h4>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Rating</label>
              <select
                className="form-input"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
              >
                <option value={5}>5 ★ - Excellent</option>
                <option value={4}>4 ★ - Good</option>
                <option value={3}>3 ★ - Average</option>
                <option value={2}>2 ★ - Needs Work</option>
                <option value={1}>1 ★ - Poor</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Comment</label>
              <input
                type="text"
                className="form-input"
                placeholder="Share your feedback..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary btn-sm" disabled={submitting}>
            {submitting ? 'Saving...' : 'Submit Review'}
          </button>
        </form>
      )}

      {order.review && (
        <div className="info-box" style={{ marginTop: '14px' }}>
          <div className="info-label">Review Given</div>
          <div className="info-value">
            {'★'.repeat(order.review.rating)} ({order.review.rating}/5) — {order.review.comment}
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderCard;
