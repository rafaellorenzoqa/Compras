const authService = require('../services/authService');
const { UnauthorizedError } = require('../utils/errors');
const { createLogger } = require('../utils/logger');

const log = createLogger('Middleware:Auth');

module.exports = function authenticate(req, res, next) {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  if (scheme !== 'Bearer' || !token) {
    log.warn('Missing or malformed Authorization header', { reqId: req.id });
    return next(UnauthorizedError('Missing Bearer token'));
  }
  try {
    const payload = authService.verifyToken(token);
    const user = authService.getUser(payload.sub);
    if (!user) throw UnauthorizedError('User no longer exists');
    req.user = { id: user.id, email: user.email };
    log.debug('Request authenticated', { reqId: req.id, userId: user.id });
    next();
  } catch (err) {
    next(err);
  }
};
