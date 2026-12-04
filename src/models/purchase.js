const { BadRequestError } = require('../utils/errors');

class Purchase {
  constructor({ id, userId, items, total, createdAt }) {
    this.id = id;
    this.userId = userId;
    this.items = items;
    this.total = total;
    this.createdAt = createdAt;
  }

  /**
   * Validates the purchase request: { items: [{ productId, quantity }] }.
   * Duplicated products are merged into a single line.
   */
  static validateRequest(body = {}) {
    if (!Array.isArray(body.items) || body.items.length === 0) {
      throw BadRequestError('items must be a non-empty array');
    }
    const errors = [];
    const merged = new Map();
    body.items.forEach((item, i) => {
      const { productId, quantity } = item || {};
      if (!Number.isInteger(productId) || productId < 1) errors.push(`items[${i}].productId must be a positive integer`);
      if (!Number.isInteger(quantity) || quantity < 1) errors.push(`items[${i}].quantity must be a positive integer`);
      if (Number.isInteger(productId) && Number.isInteger(quantity) && productId > 0 && quantity > 0) {
        merged.set(productId, (merged.get(productId) || 0) + quantity);
      }
    });
    if (errors.length) throw BadRequestError('Validation failed', errors);
    return [...merged].map(([productId, quantity]) => ({ productId, quantity }));
  }

  toPublic() {
    return { ...this };
  }
}

module.exports = Purchase;
