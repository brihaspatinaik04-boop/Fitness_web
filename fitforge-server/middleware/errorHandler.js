'use strict';

/**
 * middleware/errorHandler.js
 * Global error handler — must be registered LAST in server.js.
 */
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  const status = err.status || err.statusCode || 500;
  const message = err.expose ? err.message : (status < 500 ? err.message : 'Internal server error');

  if (status >= 500) {
    console.error('[unhandled error]', err);
  }

  res.status(status).json({ error: message });
}

module.exports = { errorHandler };
