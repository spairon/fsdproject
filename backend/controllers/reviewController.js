// controllers/reviewController.js
// Handles leaving a rating and review after an order is completed,
// and reading reviews for a student's public profile.

const Review = require('../models/Review');
const Order = require('../models/Order');

// @desc    Add a rating and review for a completed order
// @route   POST /api/reviews
// @access  Private (Client of the completed order only)
const addReview = async (req, res) => {
  try {
    const { orderId, rating, comment } = req.body;

    if (!orderId || !rating || !comment) {
      return res.status(400).json({
        message: 'Please provide orderId, rating (1-5), and comment.',
      });
    }

    const numericRating = Number(rating);
    if (numericRating < 1 || numericRating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5.' });
    }

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    if (order.client.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Only the client who placed the order can leave a review.',
      });
    }

    if (order.status !== 'completed') {
      return res.status(400).json({
        message: 'You can only review an order after marking it as completed.',
      });
    }

    const existingReview = await Review.findOne({ order: orderId });
    if (existingReview) {
      return res.status(400).json({
        message: 'A review has already been submitted for this order.',
      });
    }

    const review = await Review.create({
      order: order._id,
      reviewer: req.user._id,
      reviewee: order.freelancer,
      rating: numericRating,
      comment: comment.trim(),
    });

    return res.status(201).json({
      message: 'Review submitted successfully!',
      review,
    });
  } catch (error) {
    console.error('Add review error:', error.message);
    return res.status(500).json({ message: 'Failed to submit review.' });
  }
};

// @desc    Get all reviews for a specific student
// @route   GET /api/reviews/user/:userId
// @access  Public
const getReviewsForStudent = async (req, res) => {
  try {
    const reviews = await Review.find({ reviewee: req.params.userId })
      .populate('reviewer', 'name college')
      .sort({ createdAt: -1 });

    const totalReviews = reviews.length;
    const averageRating =
      totalReviews > 0
        ? Number(
            (
              reviews.reduce((sum, item) => sum + item.rating, 0) / totalReviews
            ).toFixed(1)
          )
        : 0;

    return res.status(200).json({
      reviews,
      totalReviews,
      averageRating,
    });
  } catch (error) {
    return res.status(400).json({ message: 'Invalid student ID.' });
  }
};

module.exports = {
  addReview,
  getReviewsForStudent,
};
