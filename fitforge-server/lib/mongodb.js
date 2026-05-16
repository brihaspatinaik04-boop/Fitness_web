'use strict';

const mongoose = require('mongoose');
const settings = require('../config/settings');

/**
 * lib/mongodb.js
 * MongoDB connection handler using Mongoose.
 */

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(settings.mongo.uri);
    console.log(`🚀 MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
