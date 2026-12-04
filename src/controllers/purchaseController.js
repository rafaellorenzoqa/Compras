const express = require('express');
const authenticate = require('../middlewares/authMiddleware');
const purchaseService = require('../services/purchaseService');
const { createLogger } = require('../utils/logger');

const log = createLogger('Controller:Purchase');
const router = express.Router();

router.use(authenticate);

router.post('/', (req, res, next) => {
  try {
    log.debug('POST /purchases', { reqId: req.id, userId: req.user.id });
    res.status(201).json(purchaseService.create(req.user.id, req.body));
  } catch (err) {
    next(err);
  }
});

router.get('/', (req, res, next) => {
  try {
    log.debug('GET /purchases', { reqId: req.id, userId: req.user.id });
    res.json(purchaseService.listByUser(req.user.id));
  } catch (err) {
    next(err);
  }
});

router.get('/:id', (req, res, next) => {
  try {
    log.debug('GET /purchases/:id', { reqId: req.id, userId: req.user.id });
    res.json(purchaseService.get(req.user.id, Number(req.params.id)));
  } catch (err) {
    next(err);
  }
});

module.exports = { basePath: '/purchases', router };
