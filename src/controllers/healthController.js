const express = require('express');
const { db } = require('../database/memoryDb');
const { createLogger } = require('../utils/logger');

const log = createLogger('Controller:Health');
const router = express.Router();

router.get('/', (req, res) => {
  const healthy = Array.isArray(db.users) && Array.isArray(db.products) && Array.isArray(db.purchases);
  log.debug('GET /health', { reqId: req.id, healthy });
  res.status(healthy ? 200 : 503).json({
    status: healthy ? 'UP' : 'DOWN',
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
    database: { status: healthy ? 'UP' : 'DOWN', type: 'in-memory' },
  });
});

module.exports = { basePath: '/health', router };
