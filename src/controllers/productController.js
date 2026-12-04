const express = require('express');
const productService = require('../services/productService');
const { createLogger } = require('../utils/logger');

const log = createLogger('Controller:Product');
const router = express.Router();

router.get('/', (req, res, next) => {
  try {
    log.debug('GET /products', { reqId: req.id });
    res.json(productService.list());
  } catch (err) {
    next(err);
  }
});

router.get('/:id', (req, res, next) => {
  try {
    log.debug('GET /products/:id', { reqId: req.id, id: req.params.id });
    res.json(productService.get(Number(req.params.id)));
  } catch (err) {
    next(err);
  }
});

module.exports = { basePath: '/products', router };
