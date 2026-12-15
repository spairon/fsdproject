// models/Gig.js
// This file defines the structure of a freelance Gig offered by a student.
// Each gig is stored in the "gigs" collection and linked to the student (freelancer) via ObjectId.

const mongoose = require('mongoose');

const gigSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please enter a gig title'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please describe what your gig includes'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Please select a category'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Please enter a price'],
      min: [1, 'Price must be at least 1'],
    },
    deliveryDays: {
      type: Number,
      required: [true, 'Please enter delivery time in days'],
      min: [1, 'Delivery time must be at least 1 day'],
    },
    skills: {
      type: [String],
      default: [],
    },
    freelancer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Gig = mongoose.model('Gig', gigSchema);

module.exports = Gig;
