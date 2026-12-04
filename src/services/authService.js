const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('../config');
const User = require('../models/user');
const userRepository = require('../repositories/userRepository');
const { ConflictError, UnauthorizedError } = require('../utils/errors');
const { createLogger } = require('../utils/logger');

const log = createLogger('Service:Auth');

function signToken(user) {
  return jwt.sign({ sub: user.id, email: user.email }, config.jwtSecret, { expiresIn: config.jwtExpiresIn });
}

module.exports = {
  async register(body) {
    const { name, email, password } = User.validateRegistration(body);
    if (userRepository.findByEmail(email)) {
      log.warn('Registration rejected: email already in use', { email });
      throw ConflictError('Email already registered');
    }
    const passwordHash = await bcrypt.hash(password, config.bcryptRounds);
    const user = userRepository.create({ name, email, passwordHash });
    log.info('User registered', { userId: user.id });
    return user.toPublic();
  },

  async login(body) {
    const { email, password } = User.validateLogin(body);
    const user = userRepository.findByEmail(email);
    const ok = user && (await bcrypt.compare(password, user.passwordHash));
    if (!ok) {
      log.warn('Login failed: invalid credentials', { email });
      throw UnauthorizedError('Invalid email or password');
    }
    log.info('Login succeeded', { userId: user.id });
    return { token: signToken(user), tokenType: 'Bearer', expiresIn: config.jwtExpiresIn, user: user.toPublic() };
  },

  verifyToken(token) {
    try {
      return jwt.verify(token, config.jwtSecret);
    } catch (err) {
      log.warn('Token verification failed', { reason: err.message });
      throw UnauthorizedError('Invalid or expired token');
    }
  },

  getUser(id) {
    return userRepository.findById(id);
  },
};
