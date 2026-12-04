const crypto = require('crypto');
const { createLogger } = require('../utils/logger');

const log = createLogger('Middleware:Request');

module.exports = function requestLogger(req, res, next) {
  req.id = crypto.randomBytes(4).toString('hex');
  const start = process.hrtime.bigint();
  log.info(`--> ${req.method} ${req.originalUrl}`, { reqId: req.id });
  res.on('finish', () => {
    const ms = Number(process.hrtime.bigint() - start) / 1e6;
    log.info(`<-- ${req.method} ${req.originalUrl} ${res.statusCode}`, { reqId: req.id, ms: Math.round(ms * 10) / 10 });
  });
  next();
};
