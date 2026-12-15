// models/Proposal.js
// This file defines a proposal submitted by a student freelancer for a posted requirement.
// Stored in the "proposals" collection, linking the requirement and the applying freelancer.

const mongoose = require('mongoose');

const proposalSchema = new mongoose.Schema(
  {
    requirement: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Requirement',
      required: true,
    },
    freelancer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    coverLetter: {
      type: String,
      required: [true, 'Please write a short message explaining how you can help'],
      trim: true,
    },
    proposedPrice: {
      type: Number,
      required: [true, 'Please enter your proposed price'],
      min: [1, 'Proposed price must be at least 1'],
    },
    deliveryDays: {
      type: Number,
      required: [true, 'Please enter estimated delivery days'],
      min: [1, 'Delivery days must be at least 1'],
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

// Prevent the same student from submitting duplicate proposals to the same requirement
proposalSchema.index({ requirement: 1, freelancer: 1 }, { unique: true });

const Proposal = mongoose.model('Proposal', proposalSchema);

module.exports = Proposal;
