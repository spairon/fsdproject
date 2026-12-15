// routes/gigRoutes.js
// Maps Gig marketplace URLs to gigController functions.

const express = require('express');
const {
  createGig,
  getAllGigs,
  getGigById,
  updateGig,
  deleteGig,
} = require('../controllers/gigController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Public routes to browse and inspect gigs
router.get('/', getAllGigs);
router.get('/:id', getGigById);

// Protected routes to create, update, or delete own gigs
router.post('/', protect, createGig);
router.put('/:id', protect, updateGig);
router.delete('/:id', protect, deleteGig);

module.exports = router;
