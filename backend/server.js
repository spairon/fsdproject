// server.js
// Entry point of the CampusGigs backend API.
// Works both locally (app.listen on port 5000) and on Vercel Serverless Functions (exports app).

const path = require('path');
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const gigRoutes = require('./routes/gigRoutes');
const requirementRoutes = require('./routes/requirementRoutes');
const proposalRoutes = require('./routes/proposalRoutes');
const orderRoutes = require('./routes/orderRoutes');
const reviewRoutes = require('./routes/reviewRoutes');

// Load environment variables from backend/.env when running locally
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();

// Allow requests from both localhost and deployed Vercel frontend URLs
app.use(cors());

// Parse JSON request bodies
app.use(express.json());

// Ensure MongoDB is connected before handling API requests (important for Vercel serverless cold starts)
app.use(async (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    await connectDB();
  }
  next();
});

// Basic health-check route to verify server and database connection
app.get('/', (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'not connected';
  res.json({
    message: 'Welcome to the CampusGigs API!',
    status: 'running',
    database: dbStatus,
  });
});

// Mount feature routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/gigs', gigRoutes);
app.use('/api/requirements', requirementRoutes);
app.use('/api/proposals', proposalRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/reviews', reviewRoutes);

const PORT = process.env.PORT || 5000;

// Start listening only when run directly (locally), not when imported as a Vercel serverless function
if (!process.env.VERCEL) {
  const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`CampusGigs backend server running on http://localhost:${PORT}`);
    });
  };

  startServer();
}

module.exports = app;
