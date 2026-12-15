// routes/userRoutes.js
// Defines API routes for viewing student profiles and updating the logged-in student's profile.

const express = require('express');
const {
  getStudents,
  getStudentById,
  updateMyProfile,
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// GET /api/users -> List all students (supports ?search=)
router.get('/', getStudents);

// PUT /api/users/profile -> Update logged-in student's profile (must come before /:id)
router.put('/profile', protect, updateMyProfile);

// GET /api/users/:id -> View a specific student's profile, gigs, and ratings
router.get('/:id', getStudentById);

module.exports = router;
