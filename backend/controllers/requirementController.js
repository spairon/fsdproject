// controllers/requirementController.js
// Handles posting work requirements, browsing open requirements, and viewing requirement details.

const Requirement = require('../models/Requirement');

// @desc    Post a new project requirement
// @route   POST /api/requirements
// @access  Private (Requires JWT)
const createRequirement = async (req, res) => {
  try {
    const { title, description, category, budget, deadlineDays, skills } = req.body;

    if (!title || !description || !category || !budget || !deadlineDays) {
      return res.status(400).json({
        message: 'Please provide title, description, category, budget, and deadline days.',
      });
    }

    let formattedSkills = [];
    if (Array.isArray(skills)) {
      formattedSkills = skills.map((s) => s.trim()).filter(Boolean);
    } else if (typeof skills === 'string') {
      formattedSkills = skills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }

    const requirement = await Requirement.create({
      title: title.trim(),
      description: description.trim(),
      category: category.trim(),
      budget: Number(budget),
      deadlineDays: Number(deadlineDays),
      skills: formattedSkills,
      client: req.user._id,
    });

    const populatedRequirement = await Requirement.findById(requirement._id).populate(
      'client',
      'name college department year'
    );

    return res.status(201).json({
      message: 'Requirement posted successfully!',
      requirement: populatedRequirement,
    });
  } catch (error) {
    console.error('Create requirement error:', error.message);
    return res.status(500).json({ message: 'Failed to post requirement.' });
  }
};

// @desc    Browse all requirements with optional search and category filters
// @route   GET /api/requirements
// @access  Public
const getAllRequirements = async (req, res) => {
  try {
    const { search, category, status } = req.query;
    const filter = {};

    if (category && category !== 'All') {
      filter.category = category;
    }

    if (status) {
      filter.status = status;
    }

    if (search && search.trim()) {
      const term = search.trim();
      filter.$or = [
        { title: { $regex: term, $options: 'i' } },
        { description: { $regex: term, $options: 'i' } },
        { skills: { $regex: term, $options: 'i' } },
      ];
    }

    const requirements = await Requirement.find(filter)
      .populate('client', 'name college department year')
      .sort({ createdAt: -1 });

    return res.status(200).json({ requirements });
  } catch (error) {
    console.error('Get requirements error:', error.message);
    return res.status(500).json({ message: 'Failed to load requirements.' });
  }
};

// @desc    Get single requirement details
// @route   GET /api/requirements/:id
// @access  Public
const getRequirementById = async (req, res) => {
  try {
    const requirement = await Requirement.findById(req.params.id).populate(
      'client',
      'name email college department year'
    );

    if (!requirement) {
      return res.status(404).json({ message: 'Requirement not found.' });
    }

    return res.status(200).json({ requirement });
  } catch (error) {
    return res.status(400).json({ message: 'Invalid requirement ID.' });
  }
};

// @desc    Delete own open requirement
// @route   DELETE /api/requirements/:id
// @access  Private (Client owner only)
const deleteRequirement = async (req, res) => {
  try {
    const requirement = await Requirement.findById(req.params.id);

    if (!requirement) {
      return res.status(404).json({ message: 'Requirement not found.' });
    }

    if (requirement.client.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only delete your own requirements.' });
    }

    await requirement.deleteOne();
    return res.status(200).json({ message: 'Requirement deleted successfully.' });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to delete requirement.' });
  }
};

module.exports = {
  createRequirement,
  getAllRequirements,
  getRequirementById,
  deleteRequirement,
};
