const { sendResponse, sendError } = require('../utils/responseUtils');
const AuthService = require('../services/authService');

class AuthController {
  // Register
  static async register(req, res, next) {
    try {
      const result = await AuthService.register(req.body);

      res.cookie('accessToken', result.accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 24 * 60 * 60 * 1000,
      });

      return sendResponse(res, 201, true, 'User registered successfully', {
        user: result.user,
        accessToken: result.accessToken,
      });
    } catch (error) {
      next(error);
    }
  }

  // Login
  static async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const result = await AuthService.login(email, password);

      res.cookie('accessToken', result.accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 24 * 60 * 60 * 1000,
      });

      return sendResponse(res, 200, true, 'Login successful', {
        user: result.user,
        accessToken: result.accessToken,
      });
    } catch (error) {
      next(error);
    }
  }

  // Logout
  static async logout(req, res, next) {
    try {
      await AuthService.logout(req.user.id);
      
      res.clearCookie('accessToken');

      return sendResponse(res, 200, true, 'Logout successful');
    } catch (error) {
      next(error);
    }
  }

  // Get Current User
  static async getCurrentUser(req, res, next) {
    try {
      const user = await AuthService.getCurrentUser(req.user.id);
      return sendResponse(res, 200, true, 'User fetched successfully', user);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AuthController;
