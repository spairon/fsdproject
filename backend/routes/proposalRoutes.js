// routes/proposalRoutes.js
// Maps proposal URLs to proposalController functions. All routes require login.

const express = require('express');
const {
  submitProposal,
  getMySentProposals,
  getReceivedProposals,
  acceptProposal,
  rejectProposal,
} = require('../controllers/proposalController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, submitProposal);
router.get('/my', protect, getMySentProposals);
router.get('/received', protect, getReceivedProposals);
router.patch('/:id/accept', protect, acceptProposal);
router.patch('/:id/reject', protect, rejectProposal);

module.exports = router;
