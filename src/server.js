const express = require('express');
const config = require('./config');
const requestLogger = require('./middlewares/requestLogger');
const { notFound, errorHandler } = require('./middlewares/errorHandler');
const { createLogger } = require('./utils/logger');

const log = createLogger('Server');

const controllers = [
  require('./controllers/healthController'),
  require('./controllers/docsController'),
  require('./controllers/authController'),
  require('./controllers/productController'),
  require('./controllers/purchaseController'),
];

const app = express();
app.use(express.json());
app.use(requestLogger);

controllers.forEach(({ basePath, router }) => {
  app.use(basePath, router);
  log.debug('Controller mounted', { basePath });
});

app.get('/', (req, res) => res.redirect('/docs'));
app.use(notFound);
app.use(errorHandler);

const server = app.listen(config.port, () => {
  log.info(`API listening on http://localhost:${config.port}`);
  log.info(`Swagger UI: http://localhost:${config.port}/docs`);
  log.info(`Health:     http://localhost:${config.port}/health`);
  if (config.jwtSecret === 'dev-secret-change-me') log.warn('Using default JWT secret; set JWT_SECRET in production');
});

process.on('unhandledRejection', (reason) => log.error('Unhandled promise rejection', { reason: String(reason) }));
process.on('uncaughtException', (err) => {
  log.error('Uncaught exception', { message: err.message, stack: err.stack });
  process.exit(1);
});
['SIGINT', 'SIGTERM'].forEach((sig) =>
  process.on(sig, () => {
    log.info(`${sig} received, shutting down`);
    server.close(() => process.exit(0));
  })
);

module.exports = app;
