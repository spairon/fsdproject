// controllers/authController.js
// Controllers contain the actual logic that processes incoming API requests.
// This file handles student registration, login, logout, and fetching the logged-in student's profile.

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');

// Helper function that creates a signed JWT token containing the student's MongoDB _id.
// The frontend stores this token and sends it with protected requests.
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });
};

// Helper function that returns a clear error if MongoDB is not connected yet.
const isDatabaseConnected = () => {
  return mongoose.connection.readyState === 1;
};

// Helper function to format student data without ever sending the hashed password.
const formatStudentResponse = (student) => {
  return {
    _id: student._id,
    name: student.name,
    email: student.email,
    college: student.college,
    department: student.department,
    year: student.year,
    bio: student.bio,
    skills: student.skills,
    profilePicture: student.profilePicture,
    role: student.role || 'student',
    createdAt: student.createdAt,
  };
};

// @desc    Register a new student account
// @route   POST /api/auth/register
// @access  Public
// This function validates the student's input, checks if the email already exists,
// hashes the password using bcryptjs, saves the student in MongoDB, and returns a JWT token.
const registerStudent = async (req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({
        message: 'Database is not connected yet. Please configure MONGO_URI in backend/.env.',
      });
    }

    const { name, email, password, college, department, year, skills, bio, role } = req.body;
    const accountRole = role === 'client' ? 'client' : 'student';

    // 1. Validate required fields
    if (!name || !email || !password || (accountRole === 'student' && !college)) {
      return res.status(400).json({
        message:
          accountRole === 'student'
            ? 'Please provide name, email, password, and college.'
            : 'Please provide name, email, and password.',
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: 'Password must be at least 6 characters long.',
      });
    }

    // 2. Check whether a student with this email is already registered
    const normalizedEmail = email.toLowerCase().trim();
    const existingStudent = await User.findOne({ email: normalizedEmail });

    if (existingStudent) {
      return res.status(400).json({
        message: 'An account with this email already exists.',
      });
    }

    // 3. Hash the password so plain-text passwords are never saved in MongoDB
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Format optional comma-separated or array skills
    let formattedSkills = [];
    if (Array.isArray(skills)) {
      formattedSkills = skills.map((s) => s.trim()).filter(Boolean);
    } else if (typeof skills === 'string') {
      formattedSkills = skills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }

    // 4. Create and save the new student document in MongoDB
    const newStudent = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      college: college ? college.trim() : '',
      department: department ? department.trim() : '',
      year: year ? year.trim() : '',
      skills: formattedSkills,
      bio: bio ? bio.trim() : '',
      role: accountRole,
    });

    // 5. Generate a JWT token and send back the student details
    const token = generateToken(newStudent._id);

    return res.status(201).json({
      message: 'Registration successful!',
      token,
      user: formatStudentResponse(newStudent),
    });
  } catch (error) {
    console.error('Register error:', error.message);
    return res.status(500).json({
      message: 'Server error while registering student.',
    });
  }
};

// @desc    Log in an existing student
// @route   POST /api/auth/login
// @access  Public
// This function checks the student's email and compares the entered password
// against the hashed password stored in MongoDB. If valid, it returns a JWT token.
const loginStudent = async (req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({
        message: 'Database is not connected yet. Please configure MONGO_URI in backend/.env.',
      });
    }

    const { email, password, role } = req.body;

    // 1. Validate input
    if (!email || !password) {
      return res.status(400).json({
        message: 'Please enter both email and password.',
      });
    }

    // 2. Find the student by email
    const normalizedEmail = email.toLowerCase().trim();
    const student = await User.findOne({ email: normalizedEmail });

    if (!student) {
      return res.status(401).json({
        message: 'Invalid email or password.',
      });
    }

    // 3. Compare entered password with the hashed password in MongoDB
    const isPasswordCorrect = await bcrypt.compare(password, student.password);

    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: 'Invalid email or password.',
      });
    }

    if (role && role !== (student.role || 'student')) {
      return res.status(403).json({
        message:
          role === 'student'
            ? 'This account is registered as a client.'
            : 'This account is registered as a student.',
      });
    }

    // 4. Generate a JWT token and send response
    const token = generateToken(student._id);

    return res.status(200).json({
      message: 'Login successful!',
      token,
      user: formatStudentResponse(student),
    });
  } catch (error) {
    console.error('Login error:', error.message);
    return res.status(500).json({
      message: 'Server error while logging in.',
    });
  }
};

// @desc    Log out the student
// @route   POST /api/auth/logout
// @access  Public
// With JWT authentication, logout happens mainly on the frontend by deleting the saved token.
// This route provides a clear API endpoint for logout actions and logging.
const logoutStudent = (req, res) => {
  return res.status(200).json({
    message: 'Logged out successfully.',
  });
};

// @desc    Get the currently logged-in student's profile
// @route   GET /api/auth/me
// @access  Private (Requires valid JWT token)
// The protect middleware already loaded req.user from MongoDB, so we simply return it.
const getCurrentStudent = async (req, res) => {
  return res.status(200).json({
    user: formatStudentResponse(req.user),
  });
};

module.exports = {
  registerStudent,
  loginStudent,
  logoutStudent,
  getCurrentStudent,
};
