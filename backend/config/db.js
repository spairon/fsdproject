// config/db.js
// Connects our Node.js + Express backend to MongoDB (local or MongoDB Atlas).
// Caches the connection across serverless requests (e.g., on Vercel) to avoid reconnecting on every call.

const mongoose = require('mongoose');

let cachedConnection = null;

// Connects to MongoDB using MONGO_URI from environment variables.
// Returns true if connected, or false if MONGO_URI is missing or connection fails.
const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return true;
  }

  const mongoURI = process.env.MONGO_URI;

  if (!mongoURI || mongoURI === 'your_mongodb_connection_string') {
    console.warn(
      'MongoDB Warning: MONGO_URI is not configured in backend/.env yet.'
    );
    return false;
  }

  try {
    if (!cachedConnection) {
      cachedConnection = mongoose.connect(mongoURI);
    }
    const connection = await cachedConnection;
    console.log(`MongoDB Connected: ${connection.connection.host}`);
    return true;
  } catch (error) {
    cachedConnection = null;
    console.error(`MongoDB Connection Error: ${error.message}`);
    // Exit locally so startup errors are obvious, but keep serverless handlers alive to return JSON errors
    if (!process.env.VERCEL) {
      process.exit(1);
    }
    return false;
  }
};

module.exports = connectDB;
