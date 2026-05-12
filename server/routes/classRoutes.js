const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const authorizeRole = require('../middleware/authorizeRole');
const validationErrorHandler = require('../middleware/validationErrorHandler');
const { validateCreateClass } = require('../validations/dataValidation');
const ClassController = require('../controllers/classController');

const router = express.Router();

/**
 * POST /api/classes
 * Create a new class
 * Authentication required - Admin only
 */
router.post('/', authMiddleware, authorizeRole('admin'), validateCreateClass, validationErrorHandler, ClassController.createClass);

/**
 * GET /api/classes
 * Get all classes with pagination and filtering
 * Authentication required
 */
router.get('/', authMiddleware, ClassController.getAllClasses);

/**
 * GET /api/classes/:classId
 * Get class by ID
 * Authentication required
 */
router.get('/:classId', authMiddleware, ClassController.getClassById);

/**
 * GET /api/classes/semester/:semester
 * Get classes by semester
 * Authentication required
 */
router.get('/semester/:semester', authMiddleware, ClassController.getClassesBySemester);

/**
 * PUT /api/classes/:classId
 * Update class
 * Authentication required - Admin only
 */
router.put('/:classId', authMiddleware, authorizeRole('admin'), ClassController.updateClass);

/**
 * DELETE /api/classes/:classId
 * Delete class
 * Authentication required - Admin only
 */
router.delete('/:classId', authMiddleware, authorizeRole('admin'), ClassController.deleteClass);

module.exports = router;
