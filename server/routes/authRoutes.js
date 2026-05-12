const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const authorizeRole = require('../middleware/authorizeRole');
const validationErrorHandler = require('../middleware/validationErrorHandler');
const { validateRegister, validateLogin } = require('../validations/authValidation');
const AuthController = require('../controllers/authController');

const router = express.Router();

/**
 * POST /api/auth/register
 * Register a new user
 * No authentication required
 */
router.post('/register', validateRegister, validationErrorHandler, AuthController.register);

/**
 * POST /api/auth/login
 * User login
 * No authentication required
 */
router.post('/login', validateLogin, validationErrorHandler, AuthController.login);

/**
 * POST /api/auth/logout
 * User logout
 * Authentication required
 */
router.post('/logout', authMiddleware, AuthController.logout);

/**
 * GET /api/auth/me
 * Get current user profile
 * Authentication required
 */
router.get('/me', authMiddleware, AuthController.getCurrentUser);

module.exports = router;
