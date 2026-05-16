'use strict';

require('dotenv').config();

/**
 * config/settings.js
 * Single source of truth for all environment-derived config.
 * All server modules (M1, M2, …) import from this file.
 */

function required(key) {
  const val = process.env[key];
  if (!val) {
    console.error(`DEBUG: Failed to find key: ${key}`);
    throw new Error(`Missing required env var: ${key}`);
  }
  return val;
}

const settings = {
  // ── Database ────────────────────────────────────────────────────────────────
  mongo: {
    uri: required('MONGODB_URI'),
  },

  // ── Supabase (DEPRECATED) ────────────────────────────────────────────────────
  supabase: {
    url: process.env.SUPABASE_URL || 'placeholder',
    serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder',
  },

  // ── Stripe ──────────────────────────────────────────────────────────────────
  stripe: {
    secretKey: required('STRIPE_SECRET_KEY'),
    webhookSecret: required('STRIPE_WEBHOOK_SECRET'),
  },

  // ── Razorpay ────────────────────────────────────────────────────────────────
  razorpay: {
    keyId: process.env.RAZORPAY_KEY_ID || 'rzp_test_placeholder',
    keySecret: process.env.RAZORPAY_KEY_SECRET || 'placeholder_secret',
  },

  // ── Redis ───────────────────────────────────────────────────────────────────
  redis: {
    url: required('REDIS_URL'),
  },

  // ── Resend (email) ───────────────────────────────────────────────────────────
  resend: {
    apiKey: process.env.RESEND_API_KEY || null,
  },

  // ── SMTP (Nodemailer) ───────────────────────────────────────────────────────
  smtp: {
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    user: process.env.SMTP_USER || null,
    pass: process.env.SMTP_PASS || null,
  },

  // ── App ─────────────────────────────────────────────────────────────────────
  app: {
    corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    jwtSecret: required('JWT_SECRET'),
    port: parseInt(process.env.PORT || '4000', 10),
  },
};

module.exports = settings;
