'use strict';

const mongoose = require('mongoose');

const nutritionLogSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  food_id: { type: Number, required: true },
  food_name: { type: String, required: true },
  grams: { type: Number, required: true },
  kcal: { type: Number, required: true, default: 0 },
  protein: { type: Number, required: true, default: 0 },
  carbs: { type: Number, required: true, default: 0 },
  fats: { type: Number, required: true, default: 0 },
  logged_at: { type: String, required: true } // YYYY-MM-DD
});

const NutritionLog = mongoose.model('NutritionLog', nutritionLogSchema);
module.exports = NutritionLog;
