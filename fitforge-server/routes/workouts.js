'use strict';

const express = require('express');
const { z } = require('zod');
const WorkoutLog = require('../models/WorkoutLog');
const { authenticate } = require('../middleware/auth');
const { WORKOUT_DATA } = require('../data/workouts');

const router = express.Router();

// All routes require auth
router.use(authenticate);

// ── Validation ────────────────────────────────────────────────────────────────

const logSchema = z.object({
  workoutId: z.number().int().min(1),
  duration:  z.number().int().min(1),        // seconds
  kcal:      z.number().int().min(0),
  date:      z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  status:    z.enum(['completed', 'partial', 'skipped']).default('completed'),
});

// ── GET /workouts — list all plans, optional ?category= filter ────────────────
router.get('/', (req, res) => {
  const { category } = req.query;
  const result = category
    ? WORKOUT_DATA.filter(w => w.category.toLowerCase() === category.toLowerCase())
    : WORKOUT_DATA;
  res.json({ data: result, total: result.length });
});

// ── GET /workouts/log — user's workout history ────────────────────────────────
// Note: must be defined BEFORE /:id so Express doesn't treat "log" as an id
router.get('/log', async (req, res) => {
  try {
    const data = await WorkoutLog.find({ user_id: req.user.id })
      .sort({ logged_at: -1 })
      .limit(50);
    res.json({ data });
  } catch (err) {
    console.error('[GET /workouts/log]', err);
    res.status(500).json({ error: 'Could not fetch workout history' });
  }
});

// ── POST /workouts/log — log a completed workout ──────────────────────────────
router.post('/log', async (req, res) => {
  const parsed = logSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(422).json({ error: 'Validation failed', details: parsed.error.flatten() });
  }

  const { workoutId, duration, kcal, date, status } = parsed.data;

  // Verify the workout plan exists in our data
  const plan = WORKOUT_DATA.find(w => w.id === workoutId);
  if (!plan) return res.status(404).json({ error: 'Workout plan not found' });

  try {
    const log = new WorkoutLog({
      user_id: req.user.id,
      workout_id: workoutId,
      duration,
      kcal,
      status,
      logged_at: date ?? new Date().toISOString().slice(0, 10),
    });
    const data = await log.save();
    res.status(201).json({ data });
  } catch (err) {
    console.error('[POST /workouts/log]', err);
    res.status(500).json({ error: 'Could not log workout' });
  }
});


const CustomWorkoutLog = require('../models/CustomWorkoutLog');

// ── CUSTOM WORKOUT ROUTES ──────────────────────────────────────────────────────

const customLogSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  duration: z.number().int().min(1),
  status: z.enum(['completed', 'rest', 'missed']).default('completed'),
  notes: z.string().optional(),
  exercises: z.array(z.object({
    name: z.string(),
    sets: z.number().min(1),
    reps: z.number().min(1),
    weight: z.number().min(0),
    restTime: z.number().min(0).optional()
  })).optional()
});

router.post('/custom-log', async (req, res) => {
  const parsed = customLogSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(422).json({ error: 'Validation failed', details: parsed.error.flatten() });
  }

  const { date, duration, status, notes, exercises = [] } = parsed.data;

  // Calculate volume
  let volume = 0;
  for (const ex of exercises) {
    volume += ex.sets * ex.reps * ex.weight;
  }

  // Calculate kcal linearly (approximate logic)
  const kcal = Math.round(duration * 7 + (volume / 1000) * 5);

  try {
    // Upsert or create new
    const existing = await CustomWorkoutLog.findOne({ userId: req.user.id, date });
    if (existing) {
        existing.status = status;
        if (status === 'completed') {
            existing.duration = duration;
            existing.exercises = exercises;
            existing.notes = notes || '';
            existing.volume = volume;
            existing.kcal = kcal;
        }
        await existing.save();
        return res.json({ data: existing });
    }

    const log = new CustomWorkoutLog({
      userId: req.user.id,
      date,
      duration: status === 'completed' ? duration : 0,
      kcal: status === 'completed' ? kcal : 0,
      status,
      notes: notes || '',
      volume: status === 'completed' ? volume : 0,
      exercises: status === 'completed' ? exercises : []
    });

    const data = await log.save();
    res.status(201).json({ data });
  } catch (err) {
    console.error('[POST /workouts/custom-log]', err);
    res.status(500).json({ error: 'Could not log custom workout' });
  }
});

router.get('/custom-log', async (req, res) => {
  try {
    const data = await CustomWorkoutLog.find({ userId: req.user.id })
      .sort({ date: -1 })
      .limit(100);
    res.json({ data });
  } catch (err) {
    console.error('[GET /workouts/custom-log]', err);
    res.status(500).json({ error: 'Failed to fetch logs' });
  }
});

router.get('/stats', async (req, res) => {
  try {
    const startOfWeek = new Date();
    startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
    const startStr = startOfWeek.toISOString().slice(0, 10);

    const logs = await CustomWorkoutLog.find({ userId: req.user.id, date: { $gte: startStr } });
    
    let totalWorkouts = 0;
    let totalVolume = 0;
    let totalDuration = 0;
    const muscleGroups = {}; // we will do simplified muscle tracking by exercise name later or ignore
    
    logs.forEach(l => {
      if (l.status === 'completed') {
        totalWorkouts++;
        totalVolume += l.volume || 0;
        totalDuration += l.duration || 0;
      }
    });

    res.json({
      totalWorkouts,
      streak: totalWorkouts, // simplified
      totalVolume,
      avgDuration: totalWorkouts ? Math.round(totalDuration / totalWorkouts) : 0,
    });
  } catch (err) {
    console.error('[GET /workouts/stats]', err);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

router.get('/prs', async (req, res) => {
  try {
    const logs = await CustomWorkoutLog.find({ userId: req.user.id, status: 'completed' });
    const prs = {};
    logs.forEach(log => {
      log.exercises.forEach(ex => {
        if (!prs[ex.name] || ex.weight > prs[ex.name].weight) {
          prs[ex.name] = { weight: ex.weight, date: log.date };
        }
      });
    });
    res.json({ prs: Object.entries(prs).map(([name, data]) => ({ name, ...data })) });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch PRs' });
  }
});

router.get('/progress/:exercise', async (req, res) => {
  try {
    const exercise = req.params.exercise;
    const logs = await CustomWorkoutLog.find({ userId: req.user.id, status: 'completed', 'exercises.name': exercise })
      .sort({ date: 1 })
      .limit(30);

    const data = logs.map(l => {
      const ex = l.exercises.find(e => e.name === exercise);
      return { date: l.date, weight: ex ? ex.weight : 0 };
    }).filter(d => d.weight > 0);

    res.json({ data });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch progress' });
  }
});

// ── GET /workouts/:id — single plan with full 5-day schedule ─────────────────
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const plan = WORKOUT_DATA.find(w => w.id === id);
  if (!plan) return res.status(404).json({ error: 'Workout not found' });
  res.json({ data: plan });
});

module.exports = router;
