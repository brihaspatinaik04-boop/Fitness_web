'use strict';

const express = require('express');
const { z } = require('zod');
const HydrationLog = require('../models/HydrationLog');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// All routes require auth
router.use(authenticate);

// ── Validation ────────────────────────────────────────────────────────────────

const logHydrationSchema = z.object({
  glasses: z.number().int().min(0).max(30),
  goal:    z.number().int().min(1).max(30).default(8),
  date:    z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

// ── POST /hydration/log — upsert today's hydration entry ─────────────────────
router.post('/log', async (req, res) => {
  const parsed = logHydrationSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(422).json({ error: 'Validation failed', details: parsed.error.flatten() });
  }

  const { glasses, goal, date } = parsed.data;
  const logDate = date ?? new Date().toISOString().slice(0, 10);

  try {
    const data = await HydrationLog.findOneAndUpdate(
      { user_id: req.user.id, logged_at: logDate },
      { glasses, goal },
      { new: true, upsert: true }
    );
    res.status(200).json({ data });
  } catch (err) {
    console.error('[POST /hydration/log]', err);
    res.status(500).json({ error: 'Could not save hydration log' });
  }
});

// ── GET /hydration/log — 7-day hydration history ─────────────────────────────
router.get('/log', async (req, res) => {
  try {
    const since = new Date();
    since.setDate(since.getDate() - 6);
    const sinceStr = since.toISOString().slice(0, 10);

    const data = await HydrationLog.find({
      user_id: req.user.id,
      logged_at: { $gte: sinceStr }
    }).sort({ logged_at: -1 });

    res.json({ data });
  } catch (err) {
    console.error('[GET /hydration/log]', err);
    res.status(500).json({ error: 'Could not fetch hydration history' });
  }
});

module.exports = router;
