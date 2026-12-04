const { expect } = require('chai');
const { request, bearer } = require('../helpers/api');
const { login } = require('../helpers/auth');
const { validateResponseSchema } = require('../helpers/schema');
const data = require('../data/purchases.json');

describe('Purchases - JSON Schema', () => {
  let token;
  before(async () => { token = await login(); });

  describe('GET /purchases', () => {
    it('200 - lista as compras do usuário', async () => {
      const res = await request('GET', '/purchases', { headers: bearer(token) });
      expect(res.status).to.equal(200);
      validateResponseSchema('GET /purchases', 200, res.body);
    });

    it('401 - sem token', async () => {
      const res = await request('GET', '/purchases');
      expect(res.status).to.equal(401);
      validateResponseSchema('GET /purchases', 401, res.body);
    });
  });

  describe('POST /purchases', () => {
    it('201 - compra válida', async () => {
      const res = await request('POST', '/purchases', { headers: bearer(token), body: data.valid });
      expect(res.status).to.equal(201);
      validateResponseSchema('POST /purchases', 201, res.body);
    });

    it('400 - corpo sem itens', async () => {
      const res = await request('POST', '/purchases', { headers: bearer(token), body: data.invalid });
      expect(res.status).to.equal(400);
      validateResponseSchema('POST /purchases', 400, res.body);
    });

    it('401 - sem token', async () => {
      const res = await request('POST', '/purchases', { body: data.valid });
      expect(res.status).to.equal(401);
      validateResponseSchema('POST /purchases', 401, res.body);
    });

    it('404 - produto inexistente', async () => {
      const res = await request('POST', '/purchases', { headers: bearer(token), body: data.unknownProduct });
      expect(res.status).to.equal(404);
      validateResponseSchema('POST /purchases', 404, res.body);
    });

    it('422 - estoque insuficiente', async () => {
      const res = await request('POST', '/purchases', { headers: bearer(token), body: data.insufficientStock });
      expect(res.status).to.equal(422);
      validateResponseSchema('POST /purchases', 422, res.body);
    });
  });

  describe('GET /purchases/{id}', () => {
    it('200 - compra do usuário', async () => {
      const res = await request('GET', `/purchases/${data.seedPurchaseId}`, { headers: bearer(token) });
      expect(res.status).to.equal(200);
      validateResponseSchema('GET /purchases/{id}', 200, res.body);
    });

    it('401 - sem token', async () => {
      const res = await request('GET', `/purchases/${data.seedPurchaseId}`);
      expect(res.status).to.equal(401);
      validateResponseSchema('GET /purchases/{id}', 401, res.body);
    });

    it('404 - compra inexistente', async () => {
      const res = await request('GET', `/purchases/${data.missingPurchaseId}`, { headers: bearer(token) });
      expect(res.status).to.equal(404);
      validateResponseSchema('GET /purchases/{id}', 404, res.body);
    });
  });
});
