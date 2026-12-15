// routes/orderRoutes.js
// Maps order endpoints to orderController functions. All order routes require login.

const express = require('express');
const {
  createOrderFromGig,
  getMyOrders,
  submitOrderWork,
  completeOrder,
} = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/gig/:gigId', protect, createOrderFromGig);
router.get('/my', protect, getMyOrders);
router.patch('/:id/submit', protect, submitOrderWork);
router.patch('/:id/complete', protect, completeOrder);

module.exports = router;
