const bcrypt = require('bcryptjs');
const config = require('../config');
const { createLogger } = require('../utils/logger');

const log = createLogger('Database');

/** In-memory "tables". Data is lost when the process stops. */
const db = {
  users: [],
  products: [],
  purchases: [],
  sequences: { users: 0, products: 0, purchases: 0 },
};

function nextId(table) {
  db.sequences[table] += 1;
  return db.sequences[table];
}

function seed() {
  const now = new Date().toISOString();
  const hash = (p) => bcrypt.hashSync(p, config.bcryptRounds);

  const users = [
    { name: 'Alice Silva', email: 'alice@example.com', password: 'alice123' },
    { name: 'Bruno Costa', email: 'bruno@example.com', password: 'bruno123' },
  ];
  users.forEach((u) =>
    db.users.push({ id: nextId('users'), name: u.name, email: u.email, passwordHash: hash(u.password), createdAt: now })
  );

  const products = [
    ['Rice 5kg', 'Long grain white rice', 24.9, 100],
    ['Black Beans 1kg', 'Carioca black beans', 8.5, 150],
    ['Olive Oil 500ml', 'Extra virgin olive oil', 39.9, 40],
    ['Coffee 500g', 'Roasted and ground coffee', 18.75, 80],
    ['Milk 1L', 'Whole UHT milk', 5.2, 200],
    ['Pasta 500g', 'Spaghetti pasta', 4.99, 120],
    ['Sugar 1kg', 'Refined sugar', 4.3, 90],
    ['Dish Soap 500ml', 'Neutral dish soap', 2.99, 60],
  ];
  products.forEach(([name, description, price, stock]) =>
    db.products.push({ id: nextId('products'), name, description, price, stock, createdAt: now })
  );

  const purchases = [
    { userId: 1, items: [[1, 2], [4, 1]] },
    { userId: 2, items: [[2, 3], [5, 6]] },
  ];
  purchases.forEach((p) => {
    const items = p.items.map(([productId, quantity]) => {
      const product = db.products.find((x) => x.id === productId);
      product.stock -= quantity;
      return { productId, name: product.name, unitPrice: product.price, quantity, subtotal: round(product.price * quantity) };
    });
    db.purchases.push({
      id: nextId('purchases'),
      userId: p.userId,
      items,
      total: round(items.reduce((s, i) => s + i.subtotal, 0)),
      createdAt: now,
    });
  });

  log.info('In-memory database seeded', {
    users: db.users.length,
    products: db.products.length,
    purchases: db.purchases.length,
  });
}

function round(n) {
  return Math.round(n * 100) / 100;
}

seed();

module.exports = { db, nextId };
