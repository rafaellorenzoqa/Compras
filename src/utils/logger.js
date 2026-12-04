const config = require('../config');

const LEVELS = { debug: 10, info: 20, warn: 30, error: 40 };

function write(level, layer, message, meta) {
  if (LEVELS[level] < (LEVELS[config.logLevel] || LEVELS.debug)) return;
  const line =
    `${new Date().toISOString()} ${level.toUpperCase().padEnd(5)} [${layer}] ${message}` +
    (meta !== undefined ? ` ${JSON.stringify(meta)}` : '');
  (level === 'error' ? console.error : console.log)(line);
}

/**
 * Creates a logger bound to an application layer
 * (Server, Controller, Middleware, Service, Model, Repository, Database).
 */
function createLogger(layer) {
  return {
    debug: (msg, meta) => write('debug', layer, msg, meta),
    info: (msg, meta) => write('info', layer, msg, meta),
    warn: (msg, meta) => write('warn', layer, msg, meta),
    error: (msg, meta) => write('error', layer, msg, meta),
  };
}

module.exports = { createLogger };
