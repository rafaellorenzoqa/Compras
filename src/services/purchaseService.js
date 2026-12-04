const Purchase = require('../models/purchase');
const productRepository = require('../repositories/productRepository');
const purchaseRepository = require('../repositories/purchaseRepository');
const { AppError, NotFoundError, BadRequestError } = require('../utils/errors');
const { createLogger } = require('../utils/logger');

const log = createLogger('Service:Purchase');
const round = (n) => Math.round(n * 100) / 100;

module.exports = {
  /** Validates stock for every line first; only then applies the purchase (all-or-nothing). */
  create(userId, body) {
    const requested = Purchase.validateRequest(body);
    log.debug('Processing purchase', { userId, lines: requested.length });

    const lines = requested.map(({ productId, quantity }) => {
      const product = productRepository.findById(productId);
      if (!product) {
        log.warn('Purchase rejected: product not found', { userId, productId });
        throw NotFoundError(`Product ${productId} not found`);
      }
      if (product.stock < quantity) {
        log.warn('Purchase rejected: insufficient stock', { userId, productId, quantity, stock: product.stock });
        throw new AppError(`Insufficient stock for "${product.name}" (available: ${product.stock})`, 422);
      }
      return { product, quantity };
    });

    const items = lines.map(({ product, quantity }) => ({
      productId: product.id,
      name: product.name,
      unitPrice: product.price,
      quantity,
      subtotal: round(product.price * quantity),
    }));
    lines.forEach(({ product, quantity }) => productRepository.decrementStock(product.id, quantity));

    const total = round(items.reduce((s, i) => s + i.subtotal, 0));
    const purchase = purchaseRepository.create({ userId, items, total });
    log.info('Purchase completed', { purchaseId: purchase.id, userId, total });
    return purchase.toPublic();
  },

  listByUser(userId) {
    return purchaseRepository.findByUser(userId).map((p) => p.toPublic());
  },

  get(userId, id) {
    if (!Number.isInteger(id) || id < 1) throw BadRequestError('Invalid purchase id');
    const purchase = purchaseRepository.findById(id);
    // Other users' purchases are reported as not found to avoid leaking their existence.
    if (!purchase || purchase.userId !== userId) {
      log.warn('Purchase not found or not owned by user', { userId, id });
      throw NotFoundError('Purchase not found');
    }
    return purchase.toPublic();
  },
};
