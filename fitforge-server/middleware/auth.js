'use strict';

const jwt = require('jsonwebtoken');
const settings = require('../config/settings');
const User = require('../models/User');

/**
 * middleware/auth.js
 *
 * Verifies the custom JWT sent in the Authorization header:
 *   Authorization: Bearer <access-token>
 *
 * On success, attaches req.user = { id, email, ... } and calls next().
 * On failure, returns 401.
 */
async function authenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Missing or malformed Authorization header' });
    }

    const token = authHeader.slice(7); // strip "Bearer "

    const decoded = jwt.verify(token, settings.app.jwtSecret);

    const user = await User.findById(decoded.sub).select('-password');
    if (!user) {
      return res.status(401).json({ error: 'Invalid or expired token' });
    }

    req.user = { id: user._id, email: user.email, name: user.name }; // Attach user
    next();
  } catch (err) {
    console.error('[auth middleware]', err);
    res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports = { authenticate };
