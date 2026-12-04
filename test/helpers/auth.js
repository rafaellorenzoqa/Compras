const { request } = require('./api');
const { userEmail, userPassword } = require('./config');

// Faz login com o usuário do .env e devolve o token JWT.
async function login(email = userEmail, password = userPassword) {
  const res = await request('POST', '/auth/login', { body: { email, password } });
  if (res.status !== 200 || !res.body || !res.body.token) {
    throw new Error(`Falha no login (status ${res.status}): ${res.text}`);
  }
  return res.body.token;
}

module.exports = { login };
