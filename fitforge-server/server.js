'use strict';

// ── Bootstrap ────────────────────────────────────────────────────────────────
// settings.js calls dotenv.config() internally, so this must be the first import.
const settings = require('./config/settings');

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const connectDB = require('./lib/mongodb');
const path = require('path');

// Connect to Database
connectDB();

// ── Route modules ────────────────────────────────────────────────────────────
const authRouter      = require('./routes/auth');
const workoutsRouter  = require('./routes/workouts');
const usersRouter     = require('./routes/users');
const nutritionRouter = require('./routes/nutrition');
const hydrationRouter = require('./routes/hydration');
const paymentsRouter  = require('./routes/payments');
const transactionsRouter = require('./routes/transactions');
const supportRouter   = require('./routes/support');

// ── Middleware modules ───────────────────────────────────────────────────────
const { errorHandler } = require('./middleware/errorHandler');

// ── App creation ─────────────────────────────────────────────────────────────
const app = express();

// Simple request logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Trust reverse proxy headers (Render, Railway, Fly …)
app.set('trust proxy', 1);

// ── Security headers ─────────────────────────────────────────────────────────
app.use(helmet());

// ── CORS ─────────────────────────────────────────────────────────────────────
app.use(
  cors({
    origin: settings.app.corsOrigin,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// ── Body parsing ──────────────────────────────────────────────────────────────
// Note: Webhook needs RAW body for signature verification.
// We mount the payment router here (or at least the webhook part) before express.json()
app.use('/payments', paymentsRouter); 

app.use(express.json({ limit: '256kb' }));
app.use(express.urlencoded({ extended: true, limit: '256kb' }));

// ── Global rate limiter ──────────────────────────────────────────────────────
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please try again later.' },
});
app.use(globalLimiter);

// Stricter limiter for auth endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many auth attempts, please try again later.' },
});

// ── Routes ────────────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => res.json({ status: 'ok', ts: new Date().toISOString() }));

app.use('/auth',      authLimiter, authRouter);
app.use('/workouts',  workoutsRouter);
app.use('/users',     usersRouter);
app.use('/nutrition',    nutritionRouter);
app.use('/hydration',    hydrationRouter);
app.use('/transactions', transactionsRouter);
app.use('/support',      supportRouter);

// ── Serve Frontend ────────────────────────────────────────────────────────────
// Serve static files from the React app build directory
const clientBuildPath = path.join(__dirname, '..', 'fitforge-client', 'dist');
app.use(express.static(clientBuildPath));

// Catch-all handler for Single Page Application (SPA) routing
app.get('*', (req, res, next) => {
  // If the request is for an API route that doesn't exist, don't serve index.html
  if (req.url.startsWith('/auth') || 
      req.url.startsWith('/workouts') || 
      req.url.startsWith('/users') || 
      req.url.startsWith('/nutrition') || 
      req.url.startsWith('/hydration') || 
      req.url.startsWith('/transactions') || 
      req.url.startsWith('/support') ||
      req.url.startsWith('/health')) {
    return next();
  }
  res.sendFile(path.join(clientBuildPath, 'index.html'));
});

// ── 404 handler ───────────────────────────────────────────────────────────────
app.use((_req, res) => res.status(404).json({ error: 'Not found' }));

// ── Global error handler (must be last) ───────────────────────────────────────
app.use(errorHandler);

// ── Start server ──────────────────────────────────────────────────────────────
const PORT = settings.app.port;
app.listen(PORT, () => {
  console.log(`✅  fitforge-server listening on http://localhost:${PORT}`);
});

module.exports = app; // exported for testing
