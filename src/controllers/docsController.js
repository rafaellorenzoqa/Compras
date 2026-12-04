const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('../../swagger.json');
const { createLogger } = require('../utils/logger');

const log = createLogger('Controller:Docs');
const router = express.Router();

router.get('/swagger.json', (req, res) => {
  log.debug('GET /docs/swagger.json', { reqId: req.id });
  res.json(swaggerDocument);
});
router.use('/', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

module.exports = { basePath: '/docs', router };
