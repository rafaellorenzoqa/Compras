const fs = require('fs');
const path = require('path');
const Ajv = require('ajv');
const addFormats = require('ajv-formats');
const { expect } = require('chai');
const { swaggerPath } = require('./config');

const swagger = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../..', swaggerPath), 'utf8'));
const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);

// Valida o corpo contra o JSON Schema que o Swagger documenta para operação + status.
// operation: "POST /auth/login" (caminho exatamente como no Swagger).
function validateResponseSchema(operation, status, body) {
  const [verb, route] = operation.split(' ');
  let response = swagger.paths[route][verb.toLowerCase()].responses[String(status)];
  if (response && response.$ref) {
    response = response.$ref.replace('#/', '').split('/').reduce((o, k) => o[k], swagger);
  }
  expect(response, `${operation} ${status} não documentado no Swagger`).to.exist;
  const schema = response.content && response.content['application/json'] && response.content['application/json'].schema;
  expect(schema, `${operation} ${status} não tem schema no Swagger`).to.exist;
  const validate = ajv.compile({ ...schema, components: swagger.components });
  const ok = validate(body);
  const msgs = (validate.errors || []).map((e) => `${e.instancePath || '$'} ${e.message}`);
  expect(ok, `Corpo viola o JSON Schema de ${operation} ${status}: ${msgs.join('; ')}`).to.equal(true);
}

module.exports = { validateResponseSchema };
