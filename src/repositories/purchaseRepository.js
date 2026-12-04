const { db, nextId } = require('../database/memoryDb');
const Purchase = require('../models/purchase');
const { createLogger } = require('../utils/logger');

const log = createLogger('Repository:Purchase');

module.exports = {
  create({ userId, items, total }) {
    const row = { id: nextId('purchases'), userId, items, total, createdAt: new Date().toISOString() };
    db.purchases.push(row);
    log.info('Purchase created', { id: row.id, userId, total });
    return new Purchase(row);
  },

  findByUser(userId) {
    const rows = db.purchases.filter((p) => p.userId === userId);
    log.debug('findByUser', { userId, count: rows.length });
    return rows.map((r) => new Purchase(r));
  },

  findById(id) {
    const row = db.purchases.find((p) => p.id === id);
    log.debug('findById', { id, found: !!row });
    return row ? new Purchase(row) : null;
  },
};
