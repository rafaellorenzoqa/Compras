const { expect } = require('chai');
const { request } = require('../helpers/api');
const { validateResponseSchema } = require('../helpers/schema');
const data = require('../data/health.json');

describe('Health - JSON Schema', () => {
  it('GET /health 200 - API saudável', async () => {
    const res = await request('GET', data.ok.path);
    expect(res.status).to.equal(data.ok.status);
    validateResponseSchema(data.ok.operation, 200, res.body);
  });

  it.skip('GET /health 503 - não há como provocar de forma controlada (sem schema no Swagger)');
});
