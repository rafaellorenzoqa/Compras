const { expect } = require('chai');
const { request } = require('../helpers/api');
const { validateResponseSchema } = require('../helpers/schema');
const data = require('../data/products.json');

describe('Products - JSON Schema', () => {
  it('GET /products 200 - lista de produtos', async () => {
    const res = await request('GET', '/products');
    expect(res.status).to.equal(200);
    validateResponseSchema('GET /products', 200, res.body);
  });

  describe('GET /products/{id}', () => {
    it('200 - produto existente', async () => {
      const res = await request('GET', `/products/${data.existingId}`);
      expect(res.status).to.equal(200);
      validateResponseSchema('GET /products/{id}', 200, res.body);
    });

    it('400 - id inválido', async () => {
      const res = await request('GET', `/products/${data.invalidId}`);
      expect(res.status).to.equal(400);
      validateResponseSchema('GET /products/{id}', 400, res.body);
    });

    it('404 - produto inexistente', async () => {
      const res = await request('GET', `/products/${data.missingId}`);
      expect(res.status).to.equal(404);
      validateResponseSchema('GET /products/{id}', 404, res.body);
    });
  });
});
