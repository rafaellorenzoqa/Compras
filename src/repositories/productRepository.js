const { db } = require('../database/memoryDb');
const Product = require('../models/product');
const { createLogger } = require('../utils/logger');

const log = createLogger('Repository:Product');

module.exports = {
  findAll() {
    log.debug('findAll', { count: db.products.length });
    return db.products.map((p) => new Product(p));
  },

  findById(id) {
    const row = db.products.find((p) => p.id === id);
    log.debug('findById', { id, found: !!row });
    return row ? new Product(row) : null;
  },

  decrementStock(id, quantity) {
    const row = db.products.find((p) => p.id === id);
    row.stock -= quantity;
    log.debug('decrementStock', { id, quantity, stock: row.stock });
  },
};
