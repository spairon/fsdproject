// models/Requirement.js
// This file defines the structure of a work requirement posted by a student client.
// Other students can browse these requirements in the "requirements" collection and submit proposals.

const mongoose = require('mongoose');

const requirementSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please enter a requirement title'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please describe what you need done'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Please select a category'],
      trim: true,
    },
    budget: {
      type: Number,
      required: [true, 'Please enter your budget'],
      min: [1, 'Budget must be at least 1'],
    },
    deadlineDays: {
      type: Number,
      required: [true, 'Please enter expected days to complete'],
      min: [1, 'Deadline must be at least 1 day'],
    },
    skills: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: ['open', 'assigned', 'completed'],
      default: 'open',
    },
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Requirement = mongoose.model('Requirement', requirementSchema);

module.exports = Requirement;
