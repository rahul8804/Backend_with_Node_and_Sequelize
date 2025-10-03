// config/auth.config.js
module.exports = {
  secret: process.env.JWT_SECRET || 'ecommerce-secret-key-2024',
  jwtExpiration: 3600, // 1 hour
  jwtRefreshExpiration: 86400, // 24 hours
};