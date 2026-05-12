const { sendError } = require('../utils/responseUtils');
const { verifyAccessToken } = require('../utils/tokenUtils');

// JWT Authentication Middleware
const authMiddleware = (req, res, next) => {
  try {
    const token =
      req.headers.authorization?.split(' ')[1] ||
      req.cookies.accessToken;

    if (!token) {
      return sendError(res, 401, 'Access token is required. Please login first.');
    }

    const decoded = verifyAccessToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    return sendError(res, 401, `Authentication failed: ${error.message}`);
  }
};

module.exports = authMiddleware;
