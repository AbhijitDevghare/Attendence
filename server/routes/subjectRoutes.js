const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const authorizeRole = require('../middleware/authorizeRole');
const validationErrorHandler = require('../middleware/validationErrorHandler');
const { validateCreateSubject } = require('../validations/dataValidation');
const SubjectController = require('../controllers/subjectController');

const router = express.Router();

/**
 * POST /api/subjects
 * Create a new subject
 * Authentication required - Admin only
 */
router.post('/', authMiddleware, authorizeRole('admin'), validateCreateSubject, validationErrorHandler, SubjectController.createSubject);

/**
 * GET /api/subjects
 * Get all subjects with pagination and filtering
 * Authentication required
 */
router.get('/', authMiddleware, SubjectController.getAllSubjects);

/**
 * GET /api/subjects/:subjectId
 * Get subject by ID
 * Authentication required
 */
router.get('/:subjectId', authMiddleware, SubjectController.getSubjectById);

/**
 * GET /api/subjects/class/:classId
 * Get subjects by class
 * Authentication required
 */
router.get('/class/:classId', authMiddleware, SubjectController.getSubjectsByClass);

/**
 * GET /api/subjects/teacher/:teacherId
 * Get subjects by teacher
 * Authentication required
 */
router.get('/teacher/:teacherId', authMiddleware, SubjectController.getSubjectsByTeacher);

/**
 * PUT /api/subjects/:subjectId
 * Update subject
 * Authentication required - Admin or Teacher
 */
router.put('/:subjectId', authMiddleware, authorizeRole('admin', 'teacher'), SubjectController.updateSubject);

/**
 * PUT /api/subjects/:subjectId/assign-teacher
 * Assign teacher to subject
 * Authentication required - Admin only
 */
router.put('/:subjectId/assign-teacher', authMiddleware, authorizeRole('admin'), SubjectController.assignTeacher);

/**
 * DELETE /api/subjects/:subjectId
 * Delete subject
 * Authentication required - Admin only
 */
router.delete('/:subjectId', authMiddleware, authorizeRole('admin'), SubjectController.deleteSubject);

module.exports = router;
