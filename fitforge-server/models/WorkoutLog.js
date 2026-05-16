'use strict';

const mongoose = require('mongoose');

const workoutLogSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  workout_id: { type: Number, required: true },
  duration: { type: Number, required: true }, // seconds
  kcal: { type: Number, required: true, default: 0 },
  status: { type: String, required: true, enum: ['completed', 'skipped', 'partial'], default: 'completed' },
  logged_at: { type: String, required: true } // YYYY-MM-DD
});

const WorkoutLog = mongoose.model('WorkoutLog', workoutLogSchema);
module.exports = WorkoutLog;
