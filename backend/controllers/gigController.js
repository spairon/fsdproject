// controllers/gigController.js
// Handles all CRUD operations for student Gigs:
// creating, viewing, searching, filtering by category, updating own gig, and deleting own gig.

const Gig = require('../models/Gig');

// Helper to normalize comma-separated or array skills input
const parseSkillsList = (skills) => {
  if (Array.isArray(skills)) {
    return skills.map((s) => s.trim()).filter(Boolean);
  }
  if (typeof skills === 'string') {
    return skills
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
};

// @desc    Create a new freelance gig
// @route   POST /api/gigs
// @access  Private (Requires JWT)
const createGig = async (req, res) => {
  try {
    const { title, description, category, price, deliveryDays, skills } = req.body;

    if (!title || !description || !category || !price || !deliveryDays) {
      return res.status(400).json({
        message: 'Please provide title, description, category, price, and delivery days.',
      });
    }

    const newGig = await Gig.create({
      title: title.trim(),
      description: description.trim(),
      category: category.trim(),
      price: Number(price),
      deliveryDays: Number(deliveryDays),
      skills: parseSkillsList(skills),
      freelancer: req.user._id,
    });

    const populatedGig = await Gig.findById(newGig._id).populate(
      'freelancer',
      'name college department year'
    );

    return res.status(201).json({
      message: 'Gig created successfully!',
      gig: populatedGig,
    });
  } catch (error) {
    console.error('Create gig error:', error.message);
    return res.status(500).json({ message: 'Failed to create gig.' });
  }
};

// @desc    Get all gigs with optional search and category filter
// @route   GET /api/gigs?search=...&category=...
// @access  Public
const getAllGigs = async (req, res) => {
  try {
    const { search, category, freelancer } = req.query;
    const filter = {};

    if (category && category !== 'All') {
      filter.category = category;
    }

    if (freelancer) {
      filter.freelancer = freelancer;
    }

    if (search && search.trim()) {
      const term = search.trim();
      filter.$or = [
        { title: { $regex: term, $options: 'i' } },
        { description: { $regex: term, $options: 'i' } },
        { skills: { $regex: term, $options: 'i' } },
      ];
    }

    const gigs = await Gig.find(filter)
      .populate('freelancer', 'name college department year profilePicture')
      .sort({ createdAt: -1 });

    return res.status(200).json({ gigs });
  } catch (error) {
    console.error('Get gigs error:', error.message);
    return res.status(500).json({ message: 'Failed to load gigs.' });
  }
};

// @desc    Get details of one gig by ID
// @route   GET /api/gigs/:id
// @access  Public
const getGigById = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id).populate(
      'freelancer',
      'name email college department year bio skills profilePicture'
    );

    if (!gig) {
      return res.status(404).json({ message: 'Gig not found.' });
    }

    return res.status(200).json({ gig });
  } catch (error) {
    return res.status(400).json({ message: 'Invalid gig ID.' });
  }
};

// @desc    Update own gig
// @route   PUT /api/gigs/:id
// @access  Private (Owner only)
const updateGig = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);

    if (!gig) {
      return res.status(404).json({ message: 'Gig not found.' });
    }

    // Ensure only the student who created this gig can update it
    if (gig.freelancer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only update your own gigs.' });
    }

    const { title, description, category, price, deliveryDays, skills } = req.body;

    gig.title = title ? title.trim() : gig.title;
    gig.description = description ? description.trim() : gig.description;
    gig.category = category ? category.trim() : gig.category;
    gig.price = price ? Number(price) : gig.price;
    gig.deliveryDays = deliveryDays ? Number(deliveryDays) : gig.deliveryDays;
    if (skills !== undefined) {
      gig.skills = parseSkillsList(skills);
    }

    const updatedGig = await gig.save();
    return res.status(200).json({
      message: 'Gig updated successfully!',
      gig: updatedGig,
    });
  } catch (error) {
    console.error('Update gig error:', error.message);
    return res.status(500).json({ message: 'Failed to update gig.' });
  }
};

// @desc    Delete own gig
// @route   DELETE /api/gigs/:id
// @access  Private (Owner only)
const deleteGig = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);

    if (!gig) {
      return res.status(404).json({ message: 'Gig not found.' });
    }

    if (gig.freelancer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only delete your own gigs.' });
    }

    await gig.deleteOne();
    return res.status(200).json({ message: 'Gig deleted successfully.' });
  } catch (error) {
    console.error('Delete gig error:', error.message);
    return res.status(500).json({ message: 'Failed to delete gig.' });
  }
};

module.exports = {
  createGig,
  getAllGigs,
  getGigById,
  updateGig,
  deleteGig,
};
