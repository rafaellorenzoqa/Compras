const { BadRequestError } = require('../utils/errors');

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

class User {
  constructor({ id, name, email, passwordHash, createdAt }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.passwordHash = passwordHash;
    this.createdAt = createdAt;
  }

  /** Validates registration input and returns normalized values. */
  static validateRegistration(body = {}) {
    const errors = [];
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';
    if (name.length < 2) errors.push('name must have at least 2 characters');
    if (!EMAIL_RE.test(email)) errors.push('email is invalid');
    if (password.length < 6) errors.push('password must have at least 6 characters');
    if (errors.length) throw BadRequestError('Validation failed', errors);
    return { name, email, password };
  }

  static validateLogin(body = {}) {
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body.password === 'string' ? body.password : '';
    if (!email || !password) throw BadRequestError('email and password are required');
    return { email, password };
  }

  /** Public representation (never exposes the password hash). */
  toPublic() {
    return { id: this.id, name: this.name, email: this.email, createdAt: this.createdAt };
  }
}

module.exports = User;
