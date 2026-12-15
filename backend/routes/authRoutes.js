// routes/authRoutes.js
// Routes define the API URLs and HTTP methods (GET, POST, etc.) for authentication.
// This file connects each URL to the matching function inside authController.js.

const express = require('express');
const {
  registerStudent,
  loginStudent,
  logoutStudent,
  getCurrentStudent,
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// POST /api/auth/register -> Creates a new student account
router.post('/register', registerStudent);

// POST /api/auth/login -> Verifies email & password and returns a JWT token
router.post('/login', loginStudent);

// POST /api/auth/logout -> Confirms student logout
router.post('/logout', logoutStudent);

// GET /api/auth/me -> Protected route that returns the currently logged-in student
router.get('/me', protect, getCurrentStudent);

module.exports = router;
