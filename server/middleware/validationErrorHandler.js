const { validationResult } = require('express-validator');
const { sendError } = require('../utils/responseUtils');

// Validation error handler middleware
const validationErrorHandler = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map((error) => ({
      field: error.param || error.path,
      message: error.msg,
      value: error.value,
    }));
    return sendError(res, 400, 'Validation Error', formattedErrors);
  }
  next();
};

module.exports = validationErrorHandler;
