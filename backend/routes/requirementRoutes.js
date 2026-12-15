// routes/requirementRoutes.js
// Maps requirement API endpoints to requirementController functions.

const express = require('express');
const {
  createRequirement,
  getAllRequirements,
  getRequirementById,
  deleteRequirement,
} = require('../controllers/requirementController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getAllRequirements);
router.get('/:id', getRequirementById);
router.post('/', protect, createRequirement);
router.delete('/:id', protect, deleteRequirement);

module.exports = router;
