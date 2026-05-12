const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const authorizeRole = require('../middleware/authorizeRole');
const validationErrorHandler = require('../middleware/validationErrorHandler');
const { validateCreateEnrollment } = require('../validations/dataValidation');
const EnrollmentController = require('../controllers/enrollmentController');

const router = express.Router();

/**
 * POST /api/enrollments
 * Create a new enrollment
 * Authentication required - Admin only
 */
router.post('/', authMiddleware, authorizeRole('admin'), validateCreateEnrollment, validationErrorHandler, EnrollmentController.createEnrollment);

/**
 * GET /api/enrollments
 * Get all enrollments with pagination and filtering
 * Authentication required - Admin only
 */
router.get('/', authMiddleware, authorizeRole('admin'), EnrollmentController.getAllEnrollments);

/**
 * GET /api/enrollments/:enrollmentId
 * Get enrollment by ID
 * Authentication required
 */
router.get('/:enrollmentId', authMiddleware, EnrollmentController.getEnrollmentById);

/**
 * GET /api/enrollments/student/:studentId
 * Get student enrollments
 * Authentication required
 */
router.get('/student/:studentId', authMiddleware, EnrollmentController.getStudentEnrollments);

/**
 * GET /api/enrollments/class/:classId
 * Get class enrollments
 * Authentication required - Admin or Teacher
 */
router.get('/class/:classId', authMiddleware, authorizeRole('admin', 'teacher'), EnrollmentController.getClassEnrollments);

/**
 * PUT /api/enrollments/:enrollmentId
 * Update enrollment
 * Authentication required - Admin only
 */
router.put('/:enrollmentId', authMiddleware, authorizeRole('admin'), EnrollmentController.updateEnrollment);

/**
 * PUT /api/enrollments/:enrollmentId/assign-subjects
 * Assign subjects to enrollment
 * Authentication required - Admin only
 */
router.put('/:enrollmentId/assign-subjects', authMiddleware, authorizeRole('admin'), EnrollmentController.assignSubjects);

/**
 * DELETE /api/enrollments/:enrollmentId
 * Delete enrollment
 * Authentication required - Admin only
 */
router.delete('/:enrollmentId', authMiddleware, authorizeRole('admin'), EnrollmentController.deleteEnrollment);

module.exports = router;
