const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const authorizeRole = require('../middleware/authorizeRole');
const validationErrorHandler = require('../middleware/validationErrorHandler');
const { validateCreateSession } = require('../validations/dataValidation');
const SessionController = require('../controllers/sessionController');

const router = express.Router();

/**
 * POST /api/sessions
 * Create a new session
 * Authentication required - Admin or Teacher
 */
router.post('/', authMiddleware, authorizeRole('admin', 'teacher'), validateCreateSession, validationErrorHandler, SessionController.createSession);

/**
 * GET /api/sessions
 * Get all sessions with pagination and filtering
 * Authentication required
 */
router.get('/', authMiddleware, SessionController.getAllSessions);

/**
 * GET /api/sessions/today
 * Get today's sessions
 * Authentication required - Teacher only
 */
router.get('/today', authMiddleware, authorizeRole('teacher'), SessionController.getTodaySessions);

/**
 * GET /api/sessions/:sessionId
 * Get session by ID
 * Authentication required
 */
router.get('/:sessionId', authMiddleware, SessionController.getSessionById);

/**
 * GET /api/sessions/teacher/:teacherId
 * Get teacher sessions
 * Authentication required - Teacher or Admin
 */
router.get('/teacher/:teacherId', authMiddleware, SessionController.getTeacherSessions);

/**
 * GET /api/sessions/class/:classId
 * Get class sessions
 * Authentication required - Teacher or Student
 */
router.get('/class/:classId', authMiddleware, SessionController.getClassSessions);

/**
 * PUT /api/sessions/:sessionId
 * Update session
 * Authentication required - Admin or Teacher
 */
router.put('/:sessionId', authMiddleware, authorizeRole('admin', 'teacher'), SessionController.updateSession);

/**
 * DELETE /api/sessions/:sessionId
 * Delete session
 * Authentication required - Admin only
 */
router.delete('/:sessionId', authMiddleware, authorizeRole('admin'), SessionController.deleteSession);

module.exports = router;
