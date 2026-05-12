const { sendResponse, sendPaginatedResponse, sendError } = require('../utils/responseUtils');
const UserService = require('../services/userService');

class UserController {
  // Get all users
  static async getAllUsers(req, res, next) {
    try {
      const { page = 1, limit = 10, role, search } = req.query;
      const result = await UserService.getAllUsers(
        { role, search },
        parseInt(page),
        parseInt(limit)
      );

      return sendPaginatedResponse(
        res,
        200,
        true,
        'Users fetched successfully',
        result.users,
        result.pagination
      );
    } catch (error) {
      next(error);
    }
  }

  // Get user by ID
  static async getUserById(req, res, next) {
    try {
      const user = await UserService.getUserById(req.params.userId);
      return sendResponse(res, 200, true, 'User fetched successfully', user);
    } catch (error) {
      next(error);
    }
  }

  // Get users by role
  static async getUsersByRole(req, res, next) {
    try {
      const { role } = req.params;
      const users = await UserService.getUsersByRole(role);
      return sendResponse(res, 200, true, `${role}s fetched successfully`, users);
    } catch (error) {
      next(error);
    }
  }

  // Update user
  static async updateUser(req, res, next) {
    try {
      const user = await UserService.updateUser(req.params.userId, req.body);
      return sendResponse(res, 200, true, 'User updated successfully', user);
    } catch (error) {
      next(error);
    }
  }

  // Deactivate user
  static async deactivateUser(req, res, next) {
    try {
      const user = await UserService.deactivateUser(req.params.userId);
      return sendResponse(res, 200, true, 'User deactivated successfully', user);
    } catch (error) {
      next(error);
    }
  }

  // Activate user
  static async activateUser(req, res, next) {
    try {
      const user = await UserService.activateUser(req.params.userId);
      return sendResponse(res, 200, true, 'User activated successfully', user);
    } catch (error) {
      next(error);
    }
  }

  // Delete user
  static async deleteUser(req, res, next) {
    try {
      const user = await UserService.deleteUser(req.params.userId);
      return sendResponse(res, 200, true, 'User deleted successfully', user);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = UserController;
