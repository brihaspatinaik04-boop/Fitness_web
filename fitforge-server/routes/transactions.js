'use strict';

const express = require('express');
const Transaction = require('../models/Transaction');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

/**
 * GET /transactions
 * Returns authenticated user's transaction history
 */
router.get('/', authenticate, async (req, res) => {
  try {
    const data = await Transaction.find({ user_id: req.user.id })
      .sort({ created_at: -1 });

    res.json({ data });
  } catch (err) {
    console.error('[GET /transactions]', err);
    res.status(500).json({ error: 'Could not fetch transaction history' });
  }
});

module.exports = router;
