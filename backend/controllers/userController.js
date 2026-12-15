// controllers/userController.js
// Handles viewing student profiles, listing students, and updating the logged-in student's profile.
// Also fetches the student's gigs and reviews so their public profile shows ratings and services.

const User = require('../models/User');
const Gig = require('../models/Gig');
const Review = require('../models/Review');

// @desc    Get all students (optional ?search= filter by name, college, or skill)
// @route   GET /api/users
// @access  Public
const getStudents = async (req, res) => {
  try {
    const search = req.query.search ? req.query.search.trim() : '';

    const query = {
      role: { $ne: 'client' },
      ...(search
      ? {
          $or: [
            { name: { $regex: search, $options: 'i' } },
            { college: { $regex: search, $options: 'i' } },
            { department: { $regex: search, $options: 'i' } },
            { skills: { $regex: search, $options: 'i' } },
          ],
        }
      : {}),
    };

    const students = await User.find(query).select('-password').sort({ createdAt: -1 });
    return res.status(200).json({ students });
  } catch (error) {
    console.error('Get students error:', error.message);
    return res.status(500).json({ message: 'Failed to load students.' });
  }
};

// @desc    Get one student's full profile, gigs, reviews, and average rating
// @route   GET /api/users/:id
// @access  Public
const getStudentById = async (req, res) => {
  try {
    const student = await User.findById(req.params.id).select('-password');

    if (!student) {
      return res.status(404).json({ message: 'Student profile not found.' });
    }

    const gigs = await Gig.find({ freelancer: student._id }).sort({ createdAt: -1 });
    const reviews = await Review.find({ reviewee: student._id })
      .populate('reviewer', 'name college')
      .sort({ createdAt: -1 });

    // Calculate average star rating from all received reviews
    const totalReviews = reviews.length;
    const averageRating =
      totalReviews > 0
        ? Number(
            (
              reviews.reduce((sum, item) => sum + item.rating, 0) / totalReviews
            ).toFixed(1)
          )
        : 0;

    return res.status(200).json({
      student,
      gigs,
      reviews,
      averageRating,
      totalReviews,
    });
  } catch (error) {
    console.error('Get student by id error:', error.message);
    return res.status(400).json({ message: 'Invalid student ID.' });
  }
};

// @desc    Update the currently logged-in student's profile
// @route   PUT /api/users/profile
// @access  Private (Requires JWT)
const updateMyProfile = async (req, res) => {
  try {
    const { name, college, department, year, bio, skills, profilePicture } = req.body;

    if (!name || !college) {
      return res.status(400).json({ message: 'Name and college are required.' });
    }

    const student = await User.findById(req.user._id);

    if (!student) {
      return res.status(404).json({ message: 'Student account not found.' });
    }

    // Convert comma-separated skills string or array into a clean array of trimmed strings
    let formattedSkills = student.skills;
    if (Array.isArray(skills)) {
      formattedSkills = skills.map((s) => s.trim()).filter(Boolean);
    } else if (typeof skills === 'string') {
      formattedSkills = skills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }

    student.name = name.trim();
    student.college = college.trim();
    student.department = department !== undefined ? department.trim() : student.department;
    student.year = year !== undefined ? year.trim() : student.year;
    student.bio = bio !== undefined ? bio.trim() : student.bio;
    student.skills = formattedSkills;
    student.profilePicture =
      profilePicture !== undefined ? profilePicture.trim() : student.profilePicture;

    const updatedStudent = await student.save();
    const safeUser = updatedStudent.toObject();
    delete safeUser.password;

    return res.status(200).json({
      message: 'Profile updated successfully!',
      user: safeUser,
    });
  } catch (error) {
    console.error('Update profile error:', error.message);
    return res.status(500).json({ message: 'Failed to update profile.' });
  }
};

module.exports = {
  getStudents,
  getStudentById,
  updateMyProfile,
};
