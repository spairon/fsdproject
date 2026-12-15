// server.js
// This is the entry point of our backend application.
// It sets up the Express server, loads environment variables, connects to MongoDB,
// enables middleware (CORS and JSON parsing), and mounts all API routes.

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

// Always load environment variables from backend/.env, even if started from the root folder
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();

// Middleware: Allow requests from our React frontend (http://localhost:5173)
app.use(cors());

// Middleware: Allow Express to read JSON data sent in request bodies
app.use(express.json());

// Basic health-check route so we can verify in the browser or Postman that the server is running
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

// Start the Express server after attempting to connect to MongoDB
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`CampusGigs backend server running on http://localhost:${PORT}`);
  });
};

startServer();
