'use strict';

const Redis = require('ioredis');
const settings = require('../config/settings');

/**
 * lib/redis.js
 * Singleton Redis client shared across modules.
 */
const redis = new Redis(settings.redis.url, {
  maxRetriesPerRequest: 3,
  lazyConnect: true,
});

redis.on('error', (err) => {
  console.error('[Redis] connection error:', err.message);
});

module.exports = { redis };
