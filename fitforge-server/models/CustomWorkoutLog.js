'use strict';

const mongoose = require('mongoose');

const customWorkoutLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: String, required: true }, // YYYY-MM-DD
  duration: { type: Number, required: true }, // minutes
  kcal: { type: Number, required: true, default: 0 },
  status: { type: String, enum: ['completed', 'rest', 'missed'], default: 'completed' },
  notes: { type: String, default: '' },
  volume: { type: Number, default: 0 }, // kg (sets * reps * weight)
  exercises: [{
    name: { type: String, required: true },
    sets: { type: Number, required: true },
    reps: { type: Number, required: true },
    weight: { type: Number, required: true },
    restTime: { type: Number, default: 0 } // seconds
  }]
}, { timestamps: true });

module.exports = mongoose.model('CustomWorkoutLog', customWorkoutLogSchema);
