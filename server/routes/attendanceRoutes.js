const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const authorizeRole = require('../middleware/authorizeRole');
const validationErrorHandler = require('../middleware/validationErrorHandler');
const { validateMarkAttendance } = require('../validations/dataValidation');
const AttendanceController = require('../controllers/attendanceController');

const router = express.Router();

/**
 * POST /api/attendance
 * Mark attendance for a student
 * Authentication required - Teacher or Admin
 */
router.post('/', authMiddleware, authorizeRole('teacher', 'admin'), validateMarkAttendance, validationErrorHandler, AttendanceController.markAttendance);

/**
 * POST /api/attendance/bulk
 * Bulk mark attendance for multiple students
 * Authentication required - Teacher or Admin
 */
router.post('/bulk', authMiddleware, authorizeRole('teacher', 'admin'), AttendanceController.bulkMarkAttendance);

/**
 * GET /api/attendance/:attendanceId
 * Get attendance record by ID
 * Authentication required
 */
router.get('/:attendanceId', authMiddleware, AttendanceController.getAttendanceById);

/**
 * GET /api/attendance/student/:studentId
 * Get all attendance records for a student
 * Authentication required
 */
router.get('/student/:studentId', authMiddleware, AttendanceController.getStudentAttendance);

/**
 * GET /api/attendance/student/:studentId/subject/:subjectId
 * Get attendance for student in a specific subject
 * Authentication required
 */
router.get('/student/:studentId/subject/:subjectId', authMiddleware, AttendanceController.getStudentSubjectAttendance);

/**
 * GET /api/attendance/subject/:subjectId
 * Get all attendance records for a subject
 * Authentication required - Teacher or Admin
 */
router.get('/subject/:subjectId', authMiddleware, authorizeRole('teacher', 'admin'), AttendanceController.getSubjectAttendance);

/**
 * GET /api/attendance/session/:sessionId
 * Get attendance records for a session
 * Authentication required - Teacher or Admin
 */
router.get('/session/:sessionId', authMiddleware, authorizeRole('teacher', 'admin'), AttendanceController.getSessionAttendance);

/**
 * GET /api/attendance/percentage/:studentId
 * Get attendance percentage for student
 * Authentication required
 */
router.get('/percentage/:studentId', authMiddleware, AttendanceController.getAttendancePercentage);

/**
 * GET /api/attendance/monthly/:studentId/:subjectId
 * Get monthly attendance report
 * Authentication required
 */
router.get('/monthly/:studentId/:subjectId', authMiddleware, AttendanceController.getMonthlyReport);

/**
 * GET /api/attendance/class/:classId/summary
 * Get class attendance summary for a date
 * Authentication required - Teacher or Admin
 */
router.get('/class/:classId/summary', authMiddleware, authorizeRole('teacher', 'admin'), AttendanceController.getClassAttendanceSummary);

/**
 * GET /api/attendance/subject/:subjectId/absentees
 * Get absentee list for a subject
 * Authentication required - Teacher or Admin
 */
router.get('/subject/:subjectId/absentees', authMiddleware, authorizeRole('teacher', 'admin'), AttendanceController.getAbsenteeList);

/**
 * PUT /api/attendance/:attendanceId
 * Update attendance record
 * Authentication required - Teacher or Admin
 */
router.put('/:attendanceId', authMiddleware, authorizeRole('teacher', 'admin'), AttendanceController.updateAttendance);

/**
 * DELETE /api/attendance/:attendanceId
 * Delete attendance record
 * Authentication required - Teacher or Admin
 */
router.delete('/:attendanceId', authMiddleware, authorizeRole('teacher', 'admin'), AttendanceController.deleteAttendance);

module.exports = router;
