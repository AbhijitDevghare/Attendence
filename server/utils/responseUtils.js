// API Response Utility
const sendResponse = (res, statusCode, success, message, data = null) => {
  const response = {
    success,
    message,
  };

  if (data) {
    response.data = data;
  }

  return res.status(statusCode).json(response);
};

// Error Response Utility
const sendError = (res, statusCode, message, errors = null) => {
  const response = {
    success: false,
    message,
  };

  if (errors) {
    response.errors = errors;
  }

  return res.status(statusCode).json(response);
};

// Paginated Response Utility
const sendPaginatedResponse = (res, statusCode, success, message, data, pagination) => {
  return res.status(statusCode).json({
    success,
    message,
    data,
    pagination,
  });
};

module.exports = {
  sendResponse,
  sendError,
  sendPaginatedResponse,
};
