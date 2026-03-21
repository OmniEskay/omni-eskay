const { NODE_ENV } = require('../config/env');

const notFoundHandler = (req, res, next) => {
  res.status(404).json({ success: false, message: 'Route not found' });
};

const errorHandler = (err, req, res, next) => {
  console.error(err.message);
  const status = err.statusCode || 500;
  const message = NODE_ENV === 'production' ? 'Internal server error' : err.message;
  res.status(status).json({ success: false, message });
};

module.exports = { notFoundHandler, errorHandler };
