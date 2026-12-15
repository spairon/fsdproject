// config/db.js
// This file connects our Node.js + Express backend to the MongoDB Atlas database.
// Keeping database connection logic in its own file keeps server.js clean and easy to read.

const mongoose = require('mongoose');

// This function reads the MONGO_URI from the .env file and connects to MongoDB.
// If the connection string is missing or invalid, it prints a helpful message.
const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI;

  if (!mongoURI || mongoURI === 'your_mongodb_connection_string') {
    console.warn(
      'MongoDB Warning: MONGO_URI is not configured in backend/.env yet.'
    );
    console.warn(
      'Follow the MongoDB Atlas Setup guide in README.md to add your connection string.'
    );
    return false;
  }

  try {
    const connection = await mongoose.connect(mongoURI);
    console.log(`MongoDB Connected: ${connection.connection.host}`);
    return true;
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
