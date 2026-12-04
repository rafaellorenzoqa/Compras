require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env'), quiet: true });

const required = ['BASE_URL', 'USER_EMAIL', 'USER_PASSWORD'];
for (const k of required) {
  if (!process.env[k]) throw new Error(`Variável ${k} ausente no arquivo .env`);
}

module.exports = {
  baseUrl: process.env.BASE_URL.replace(/\/$/, ''),
  userEmail: process.env.USER_EMAIL,
  userPassword: process.env.USER_PASSWORD,
  swaggerPath: process.env.SWAGGER_PATH || 'swagger.json',
};
