'use strict';

const express = require('express');
const { z } = require('zod');
const NutritionLog = require('../models/NutritionLog');
const { authenticate } = require('../middleware/auth');
const { FOOD_DB } = require('../data/foods');

const router = express.Router();

// All routes require auth
router.use(authenticate);

// ── Validation ────────────────────────────────────────────────────────────────

const logNutritionSchema = z.object({
  foodId:    z.number().int().min(1),
  foodName:  z.string().min(1).max(120),
  grams:     z.number().int().min(1),
  kcal:      z.number().int().min(0),
  protein:   z.number().min(0),
  carbs:     z.number().min(0),
  fats:      z.number().min(0),
  date:      z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

// ── GET /foods — list all foods, optional ?search= filter ────────────────────
router.get('/foods', (req, res) => {
  const { search } = req.query;
  const result = search
    ? FOOD_DB.filter(f => f.name.toLowerCase().includes(search.toLowerCase()))
    : FOOD_DB;
  res.json({ data: result, total: result.length });
});

// ── GET /nutrition/log — 7-day nutrition history ──────────────────────────────
router.get('/log', async (req, res) => {
  try {
    const since = new Date();
    since.setDate(since.getDate() - 6); // last 7 days including today
    const sinceStr = since.toISOString().slice(0, 10);

    const data = await NutritionLog.find({
      user_id: req.user.id,
      logged_at: { $gte: sinceStr }
    }).sort({ logged_at: -1 });

    res.json({ data });
  } catch (err) {
    console.error('[GET /nutrition/log]', err);
    res.status(500).json({ error: 'Could not fetch nutrition history' });
  }
});

// ── POST /nutrition/log — log a food entry ────────────────────────────────────
router.post('/log', async (req, res) => {
  const parsed = logNutritionSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(422).json({ error: 'Validation failed', details: parsed.error.flatten() });
  }

  const { foodId, foodName, grams, kcal, protein, carbs, fats, date } = parsed.data;

  try {
    const log = new NutritionLog({
      user_id: req.user.id,
      food_id: foodId,
      food_name: foodName,
      grams,
      kcal,
      protein,
      carbs,
      fats,
      logged_at: date ?? new Date().toISOString().slice(0, 10),
    });
    const data = await log.save();
    res.status(201).json({ data });
  } catch (err) {
    console.error('[POST /nutrition/log]', err);
    res.status(500).json({ error: 'Could not log nutrition entry' });
  }
});

module.exports = router;
