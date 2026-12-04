const { expect } = require('chai');
const { request } = require('../helpers/api');
const { validateResponseSchema } = require('../helpers/schema');
const { userEmail, userPassword } = require('../helpers/config');
const data = require('../data/auth.json');

describe('Auth - JSON Schema', () => {
  describe('POST /auth/register', () => {
    it('201 - cadastro de usuário novo', async () => {
      const body = { ...data.register.valid, email: `teste${Date.now()}@example.com` };
      const res = await request('POST', '/auth/register', { body });
      expect(res.status).to.equal(201);
      validateResponseSchema('POST /auth/register', 201, res.body);
    });

    it('400 - corpo sem campos obrigatórios', async () => {
      const res = await request('POST', '/auth/register', { body: data.register.invalid });
      expect(res.status).to.equal(400);
      validateResponseSchema('POST /auth/register', 400, res.body);
    });

    it('409 - e-mail já cadastrado', async () => {
      const body = { ...data.register.valid, email: userEmail };
      const res = await request('POST', '/auth/register', { body });
      expect(res.status).to.equal(409);
      validateResponseSchema('POST /auth/register', 409, res.body);
    });
  });

  describe('POST /auth/login', () => {
    it('200 - credenciais válidas', async () => {
      const res = await request('POST', '/auth/login', { body: { email: userEmail, password: userPassword } });
      expect(res.status).to.equal(200);
      validateResponseSchema('POST /auth/login', 200, res.body);
    });

    it('400 - corpo sem campos obrigatórios', async () => {
      const res = await request('POST', '/auth/login', { body: data.login.invalid });
      expect(res.status).to.equal(400);
      validateResponseSchema('POST /auth/login', 400, res.body);
    });

    it('401 - senha incorreta', async () => {
      const res = await request('POST', '/auth/login', { body: { email: userEmail, password: data.login.wrongPassword } });
      expect(res.status).to.equal(401);
      validateResponseSchema('POST /auth/login', 401, res.body);
    });
  });
});
