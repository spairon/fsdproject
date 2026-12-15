// controllers/proposalController.js
// Handles submitting proposals to requirements, viewing sent/received proposals,
// preventing duplicate proposals, and accepting/rejecting proposals.
// Accepting a proposal automatically creates an Order in MongoDB!

const Proposal = require('../models/Proposal');
const Requirement = require('../models/Requirement');
const Order = require('../models/Order');

// @desc    Submit a proposal for an open requirement
// @route   POST /api/proposals
// @access  Private
const submitProposal = async (req, res) => {
  try {
    const { requirementId, coverLetter, proposedPrice, deliveryDays } = req.body;

    if (!requirementId || !coverLetter || !proposedPrice || !deliveryDays) {
      return res.status(400).json({
        message: 'Please provide requirementId, coverLetter, proposedPrice, and deliveryDays.',
      });
    }

    const requirement = await Requirement.findById(requirementId);

    if (!requirement) {
      return res.status(404).json({ message: 'Requirement not found.' });
    }

    if (requirement.status !== 'open') {
      return res.status(400).json({
        message: 'This requirement is no longer accepting proposals.',
      });
    }

    // Prevent students from applying to their own posted requirement
    if (requirement.client.toString() === req.user._id.toString()) {
      return res.status(400).json({
        message: 'You cannot submit a proposal to your own requirement.',
      });
    }

    // Prevent duplicate applications from the same student
    const existingProposal = await Proposal.findOne({
      requirement: requirementId,
      freelancer: req.user._id,
    });

    if (existingProposal) {
      return res.status(400).json({
        message: 'You have already submitted a proposal for this requirement.',
      });
    }

    const proposal = await Proposal.create({
      requirement: requirementId,
      freelancer: req.user._id,
      coverLetter: coverLetter.trim(),
      proposedPrice: Number(proposedPrice),
      deliveryDays: Number(deliveryDays),
    });

    return res.status(201).json({
      message: 'Proposal submitted successfully!',
      proposal,
    });
  } catch (error) {
    console.error('Submit proposal error:', error.message);
    return res.status(500).json({ message: 'Failed to submit proposal.' });
  }
};

// @desc    Get proposals submitted BY the logged-in student
// @route   GET /api/proposals/my
// @access  Private
const getMySentProposals = async (req, res) => {
  try {
    const proposals = await Proposal.find({ freelancer: req.user._id })
      .populate({
        path: 'requirement',
        populate: { path: 'client', select: 'name college' },
      })
      .sort({ createdAt: -1 });

    return res.status(200).json({ proposals });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load your proposals.' });
  }
};

// @desc    Get proposals received ON requirements posted by the logged-in student
// @route   GET /api/proposals/received
// @access  Private
const getReceivedProposals = async (req, res) => {
  try {
    const myRequirements = await Requirement.find({ client: req.user._id }).select('_id');
    const requirementIds = myRequirements.map((item) => item._id);

    const proposals = await Proposal.find({ requirement: { $in: requirementIds } })
      .populate('requirement', 'title budget status category')
      .populate('freelancer', 'name email college department year skills')
      .sort({ createdAt: -1 });

    return res.status(200).json({ proposals });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load received proposals.' });
  }
};

// @desc    Accept a proposal and automatically create a project Order
// @route   PATCH /api/proposals/:id/accept
// @access  Private (Requirement client only)
const acceptProposal = async (req, res) => {
  try {
    const proposal = await Proposal.findById(req.params.id).populate('requirement');

    if (!proposal || !proposal.requirement) {
      return res.status(404).json({ message: 'Proposal or requirement not found.' });
    }

    const requirement = proposal.requirement;

    if (requirement.client.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Only the student who posted the requirement can accept a proposal.',
      });
    }

    if (proposal.status !== 'pending') {
      return res.status(400).json({ message: 'This proposal has already been processed.' });
    }

    if (requirement.status !== 'open') {
      return res.status(400).json({ message: 'This requirement is already assigned.' });
    }

    // 1. Mark this proposal accepted
    proposal.status = 'accepted';
    await proposal.save();

    // 2. Reject all other pending proposals for this same requirement
    await Proposal.updateMany(
      { requirement: requirement._id, _id: { $ne: proposal._id }, status: 'pending' },
      { status: 'rejected' }
    );

    // 3. Mark the requirement as assigned
    requirement.status = 'assigned';
    await requirement.save();

    // 4. Automatically create the Order document in MongoDB
    const order = await Order.create({
      title: requirement.title,
      description: requirement.description,
      orderType: 'requirement',
      requirement: requirement._id,
      proposal: proposal._id,
      client: requirement.client,
      freelancer: proposal.freelancer,
      price: proposal.proposedPrice,
      status: 'in_progress',
    });

    return res.status(200).json({
      message: 'Proposal accepted and order created!',
      proposal,
      order,
    });
  } catch (error) {
    console.error('Accept proposal error:', error.message);
    return res.status(500).json({ message: 'Failed to accept proposal.' });
  }
};

// @desc    Reject a pending proposal
// @route   PATCH /api/proposals/:id/reject
// @access  Private (Requirement client only)
const rejectProposal = async (req, res) => {
  try {
    const proposal = await Proposal.findById(req.params.id).populate('requirement');

    if (!proposal || !proposal.requirement) {
      return res.status(404).json({ message: 'Proposal not found.' });
    }

    if (proposal.requirement.client.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Only the student who posted the requirement can reject a proposal.',
      });
    }

    if (proposal.status !== 'pending') {
      return res.status(400).json({ message: 'This proposal has already been processed.' });
    }

    proposal.status = 'rejected';
    await proposal.save();

    return res.status(200).json({
      message: 'Proposal rejected.',
      proposal,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to reject proposal.' });
  }
};

module.exports = {
  submitProposal,
  getMySentProposals,
  getReceivedProposals,
  acceptProposal,
  rejectProposal,
};
