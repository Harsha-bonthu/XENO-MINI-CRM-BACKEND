const app = require('../src/index');

module.exports = (req, res) => {
  // Vercel serverless handler for Express
  return app(req, res);
};
