'use strict';

const mongoose = require('mongoose');

const hydrationLogSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  glasses: { type: Number, required: true, default: 0 },
  goal: { type: Number, required: true, default: 8 },
  logged_at: { type: String, required: true } // YYYY-MM-DD
});

// Ensure only one log per user per day
hydrationLogSchema.index({ user_id: 1, logged_at: 1 }, { unique: true });

const HydrationLog = mongoose.model('HydrationLog', hydrationLogSchema);
module.exports = HydrationLog;
