// models/User.js
// This file defines the structure (Schema) of a student account in MongoDB.
// Every student who registers on CampusGigs is stored as a document in the "users" collection.
// Students can act as both freelancers (offering gigs) and clients (hiring other students).

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please enter your full name'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please enter your email address'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Please enter a password'],
      minlength: [6, 'Password must be at least 6 characters long'],
    },
    role: {
      type: String,
      enum: ['student', 'client'],
      default: 'student',
      required: true,
    },
    college: {
      type: String,
      required: function collegeRequired() {
        return this.role !== 'client';
      },
      default: '',
      trim: true,
    },
    department: {
      type: String,
      default: '',
      trim: true,
    },
    year: {
      type: String,
      default: '',
      trim: true,
    },
    bio: {
      type: String,
      default: '',
      trim: true,
    },
    skills: {
      type: [String],
      default: [],
    },
    profilePicture: {
      type: String,
      default: '',
    },
  },
  {
    // Automatically adds "createdAt" and "updatedAt" timestamps to every user document
    timestamps: true,
  }
);

// Create and export the User model. Mongoose automatically uses the "users" collection in MongoDB.
const User = mongoose.model('User', userSchema);

module.exports = User;
