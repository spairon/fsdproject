// middleware/authMiddleware.js
// Middleware functions run BEFORE a request reaches a controller.
// This file verifies the JWT token sent by the frontend so only logged-in students
// can access protected routes (like viewing their dashboard or creating a gig).

const jwt = require('jsonwebtoken');
const User = require('../models/User');

// This function checks the "Authorization: Bearer <token>" header in incoming requests.
// If the token is valid, it attaches the logged-in student's data to req.user and calls next().
const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // Make sure the request includes a Bearer token
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'Not authorized. Please log in to continue.',
      });
    }

    // Extract the token string after "Bearer "
    const token = authHeader.split(' ')[1];

    // Verify the token using our secret key from .env
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Find the student in MongoDB using the ID saved inside the token, excluding the password
    const currentStudent = await User.findById(decoded.id).select('-password');

    if (!currentStudent) {
      return res.status(401).json({
        message: 'User account no longer exists.',
      });
    }

    // Attach student object to the request so the next controller can use req.user
    req.user = currentStudent;
    next();
  } catch (error) {
    return res.status(401).json({
      message: 'Invalid or expired token. Please log in again.',
    });
  }
};

module.exports = { protect };
