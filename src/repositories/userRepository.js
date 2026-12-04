const { db, nextId } = require('../database/memoryDb');
const User = require('../models/user');
const { createLogger } = require('../utils/logger');

const log = createLogger('Repository:User');

module.exports = {
  findByEmail(email) {
    const row = db.users.find((u) => u.email === email);
    log.debug('findByEmail', { email, found: !!row });
    return row ? new User(row) : null;
  },

  findById(id) {
    const row = db.users.find((u) => u.id === id);
    log.debug('findById', { id, found: !!row });
    return row ? new User(row) : null;
  },

  create({ name, email, passwordHash }) {
    const row = { id: nextId('users'), name, email, passwordHash, createdAt: new Date().toISOString() };
    db.users.push(row);
    log.info('User created', { id: row.id });
    return new User(row);
  },
};
