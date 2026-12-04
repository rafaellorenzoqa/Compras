const { createLogger } = require('../utils/logger');

const log = createLogger('Middleware:Error');

function notFound(req, res) {
  log.warn('Route not found', { reqId: req.id, method: req.method, url: req.originalUrl });
  res.status(404).json({ error: 'Route not found' });
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  // Malformed JSON body
  if (err.type === 'entity.parse.failed') {
    log.warn('Invalid JSON body', { reqId: req.id });
    return res.status(400).json({ error: 'Invalid JSON body' });
  }
  const status = err.status || 500;
  if (status >= 500) {
    log.error('Unhandled error', { reqId: req.id, message: err.message, stack: err.stack });
    return res.status(500).json({ error: 'Internal server error' });
  }
  log.warn('Request failed', { reqId: req.id, status, message: err.message });
  res.status(status).json({ error: err.message, ...(err.details && { details: err.details }) });
}

module.exports = { notFound, errorHandler };
