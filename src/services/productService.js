const productRepository = require('../repositories/productRepository');
const { NotFoundError, BadRequestError } = require('../utils/errors');
const { createLogger } = require('../utils/logger');

const log = createLogger('Service:Product');

module.exports = {
  list() {
    log.debug('Listing products');
    return productRepository.findAll().map((p) => p.toPublic());
  },

  get(id) {
    if (!Number.isInteger(id) || id < 1) throw BadRequestError('Invalid product id');
    const product = productRepository.findById(id);
    if (!product) {
      log.warn('Product not found', { id });
      throw NotFoundError('Product not found');
    }
    return product.toPublic();
  },
};
