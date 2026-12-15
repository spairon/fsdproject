// routes/reviewRoutes.js
// Maps review API URLs to reviewController functions.

const express = require('express');
const { addReview, getReviewsForStudent } = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, addReview);
router.get('/user/:userId', getReviewsForStudent);

module.exports = router;
