// controllers/orderController.js
// Handles creating orders directly from a gig, viewing orders (as client or freelancer),
// submitting completed work, and marking orders as completed.

const Order = require('../models/Order');
const Gig = require('../models/Gig');
const Requirement = require('../models/Requirement');
const Review = require('../models/Review');

// @desc    Create an order directly from a Gig
// @route   POST /api/orders/gig/:gigId
// @access  Private
const createOrderFromGig = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.gigId);

    if (!gig) {
      return res.status(404).json({ message: 'Gig not found.' });
    }

    if (gig.freelancer.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'You cannot order your own gig.' });
    }

    const order = await Order.create({
      title: gig.title,
      description: gig.description,
      orderType: 'gig',
      gig: gig._id,
      client: req.user._id,
      freelancer: gig.freelancer,
      price: gig.price,
      status: 'in_progress',
    });

    return res.status(201).json({
      message: 'Order placed successfully!',
      order,
    });
  } catch (error) {
    console.error('Create gig order error:', error.message);
    return res.status(500).json({ message: 'Failed to place order.' });
  }
};

// @desc    Get all orders where the logged-in student is either the client or the freelancer
// @route   GET /api/orders/my
// @access  Private
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      $or: [{ client: req.user._id }, { freelancer: req.user._id }],
    })
      .populate('client', 'name email college')
      .populate('freelancer', 'name email college')
      .sort({ createdAt: -1 });

    // Check which completed orders already have a review
    const orderIds = orders.map((order) => order._id);
    const reviews = await Review.find({ order: { $in: orderIds } }).select('order rating comment');
    const reviewByOrderId = new Map(
      reviews.map((rev) => [rev.order.toString(), rev])
    );

    const enrichedOrders = orders.map((order) => {
      const orderObj = order.toObject();
      orderObj.review = reviewByOrderId.get(order._id.toString()) || null;
      return orderObj;
    });

    return res.status(200).json({ orders: enrichedOrders });
  } catch (error) {
    console.error('Get orders error:', error.message);
    return res.status(500).json({ message: 'Failed to load orders.' });
  }
};

// @desc    Freelancer submits finished work for an order
// @route   PATCH /api/orders/:id/submit
// @access  Private (Freelancer only)
const submitOrderWork = async (req, res) => {
  try {
    const { submissionNote, submissionLink } = req.body;

    if (!submissionNote) {
      return res.status(400).json({ message: 'Please enter a brief submission note.' });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    if (order.freelancer.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Only the assigned freelancer can submit work for this order.',
      });
    }

    if (order.status === 'completed') {
      return res.status(400).json({ message: 'This order is already completed.' });
    }

    order.submissionNote = submissionNote.trim();
    order.submissionLink = submissionLink ? submissionLink.trim() : '';
    order.status = 'submitted';

    const updatedOrder = await order.save();
    return res.status(200).json({
      message: 'Work submitted successfully! Waiting for client approval.',
      order: updatedOrder,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to submit work.' });
  }
};

// @desc    Client marks an order as completed
// @route   PATCH /api/orders/:id/complete
// @access  Private (Client only)
const completeOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    if (order.client.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Only the client can mark this order as completed.',
      });
    }

    order.status = 'completed';
    const updatedOrder = await order.save();

    // If this order came from a requirement, mark the requirement completed too
    if (order.requirement) {
      await Requirement.findByIdAndUpdate(order.requirement, { status: 'completed' });
    }

    return res.status(200).json({
      message: 'Order marked as completed! You can now leave a review.',
      order: updatedOrder,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to complete order.' });
  }
};

module.exports = {
  createOrderFromGig,
  getMyOrders,
  submitOrderWork,
  completeOrder,
};
