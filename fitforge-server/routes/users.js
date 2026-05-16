'use strict';

const express = require('express');
const { z } = require('zod');
const User = require('../models/User');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

// All routes require auth
router.use(authenticate);

// ── Validation ────────────────────────────────────────────────────────────────

const patchProfileSchema = z.object({
  name: z.string().min(2).max(80).optional(),
  goal: z.string().min(2).max(120).optional(),
}).refine(data => Object.keys(data).length > 0, {
  message: 'At least one field (name or goal) must be provided',
});

// ── GET /users/me — current user profile ─────────────────────────────────────
router.get('/me', async (req, res) => {
  try {
    const data = await User.findById(req.user.id).select('-password');
    if (!data) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    res.json({ data });
  } catch (err) {
    console.error('[GET /users/me]', err);
    res.status(500).json({ error: 'Could not fetch profile' });
  }
});

// ── PATCH /users/profile — update name and/or goal ───────────────────────────
router.patch('/profile', async (req, res) => {
  const parsed = patchProfileSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(422).json({ error: 'Validation failed', details: parsed.error.flatten() });
  }

  try {
    const data = await User.findByIdAndUpdate(
      req.user.id,
      { $set: parsed.data },
      { new: true }
    ).select('-password');
    
    res.json({ data });
  } catch (err) {
    console.error('[PATCH /users/profile]', err);
    res.status(500).json({ error: 'Could not update profile' });
  }
});

module.exports = router;
