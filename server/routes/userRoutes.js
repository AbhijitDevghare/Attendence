const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const authorizeRole = require('../middleware/authorizeRole');
const validationErrorHandler = require('../middleware/validationErrorHandler');
const { validateUpdateUser, validatePagination } = require('../validations/dataValidation');
const UserController = require('../controllers/userController');

const router = express.Router();

/**
 * GET /api/users
 * Get all users with pagination and filtering
 * Authentication required - Admin only
 */
router.get('/', authMiddleware, authorizeRole('admin'), UserController.getAllUsers);

/**
 * GET /api/users/:userId
 * Get user by ID
 * Authentication required
 */
router.get('/:userId', authMiddleware, UserController.getUserById);

/**
 * GET /api/users/role/:role
 * Get all users by role
 * Authentication required - Admin only
 */
router.get('/role/:role', authMiddleware, authorizeRole('admin'), UserController.getUsersByRole);

/**
 * PUT /api/users/:userId
 * Update user
 * Authentication required
 */
router.put('/:userId', authMiddleware, validateUpdateUser, validationErrorHandler, UserController.updateUser);

/**
 * PUT /api/users/:userId/deactivate
 * Deactivate user
 * Authentication required - Admin only
 */
router.put('/:userId/deactivate', authMiddleware, authorizeRole('admin'), UserController.deactivateUser);

/**
 * PUT /api/users/:userId/activate
 * Activate user
 * Authentication required - Admin only
 */
router.put('/:userId/activate', authMiddleware, authorizeRole('admin'), UserController.activateUser);

/**
 * DELETE /api/users/:userId
 * Delete user
 * Authentication required - Admin only
 */
router.delete('/:userId', authMiddleware, authorizeRole('admin'), UserController.deleteUser);

module.exports = router;
