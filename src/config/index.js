module.exports = {
  port: Number(process.env.PORT) || 3000,
  jwtSecret: process.env.JWT_SECRET || 'dev-secret-change-me',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1h',
  logLevel: (process.env.LOG_LEVEL || 'debug').toLowerCase(),
  bcryptRounds: 8,
};
