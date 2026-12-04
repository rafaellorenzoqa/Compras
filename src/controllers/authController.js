const express = require('express');
const authService = require('../services/authService');
const { createLogger } = require('../utils/logger');

const log = createLogger('Controller:Auth');
const router = express.Router();

router.post('/register', async (req, res, next) => {
  try {
    log.debug('POST /auth/register', { reqId: req.id });
    res.status(201).json(await authService.register(req.body));
  } catch (err) {
    next(err);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    log.debug('POST /auth/login', { reqId: req.id });
    res.json(await authService.login(req.body));
  } catch (err) {
    next(err);
  }
});

module.exports = { basePath: '/auth', router };
