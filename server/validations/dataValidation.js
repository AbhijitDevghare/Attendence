const { body, param, query } = require('express-validator');

// Create Class Validation
const validateCreateClass = [
  body('className')
    .trim()
    .notEmpty()
    .withMessage('Class name is required')
    .isLength({ min: 2 })
    .withMessage('Class name must be at least 2 characters'),
  
  body('semester')
    .isInt({ min: 1, max: 8 })
    .withMessage('Semester must be between 1 and 8'),
  
  body('division')
    .optional()
    .isIn(['A', 'B', 'C', 'D'])
    .withMessage('Division must be A, B, C, or D'),
  
  body('academicYear')
    .matches(/^\d{4}-\d{4}$/)
    .withMessage('Academic year format should be YYYY-YYYY'),
];

// Create Subject Validation
const validateCreateSubject = [
  body('subjectName')
    .trim()
    .notEmpty()
    .withMessage('Subject name is required'),
  
  body('subjectCode')
    .trim()
    .notEmpty()
    .withMessage('Subject code is required')
    .isLength({ min: 3, max: 10 })
    .withMessage('Subject code must be between 3 and 10 characters'),
  
  body('teacher')
    .notEmpty()
    .withMessage('Teacher ID is required')
    .isMongoId()
    .withMessage('Invalid teacher ID'),
  
  body('class')
    .notEmpty()
    .withMessage('Class ID is required')
    .isMongoId()
    .withMessage('Invalid class ID'),
  
  body('credits')
    .optional()
    .isInt({ min: 1, max: 6 })
    .withMessage('Credits must be between 1 and 6'),
  
  body('semester')
    .isInt({ min: 1, max: 8 })
    .withMessage('Semester must be between 1 and 8'),
];

// Create Enrollment Validation
const validateCreateEnrollment = [
  body('student')
    .notEmpty()
    .withMessage('Student ID is required')
    .isMongoId()
    .withMessage('Invalid student ID'),
  
  body('class')
    .notEmpty()
    .withMessage('Class ID is required')
    .isMongoId()
    .withMessage('Invalid class ID'),
  
  body('subjects')
    .optional()
    .isArray()
    .withMessage('Subjects must be an array'),
  
  body('semester')
    .isInt({ min: 1, max: 8 })
    .withMessage('Semester must be between 1 and 8'),
  
  body('academicYear')
    .matches(/^\d{4}-\d{4}$/)
    .withMessage('Academic year format should be YYYY-YYYY'),
];

// Create Session Validation
const validateCreateSession = [
  body('subject')
    .notEmpty()
    .withMessage('Subject ID is required')
    .isMongoId()
    .withMessage('Invalid subject ID'),
  
  body('class')
    .notEmpty()
    .withMessage('Class ID is required')
    .isMongoId()
    .withMessage('Invalid class ID'),
  
  body('teacher')
    .notEmpty()
    .withMessage('Teacher ID is required')
    .isMongoId()
    .withMessage('Invalid teacher ID'),
  
  body('date')
    .notEmpty()
    .withMessage('Date is required')
    .isISO8601()
    .withMessage('Invalid date format'),
  
  body('startTime')
    .matches(/^([0-1][0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage('Start time format should be HH:MM'),
  
  body('endTime')
    .matches(/^([0-1][0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage('End time format should be HH:MM'),
];

// Mark Attendance Validation
const validateMarkAttendance = [
  body('student')
    .notEmpty()
    .withMessage('Student ID is required')
    .isMongoId()
    .withMessage('Invalid student ID'),
  
  body('subject')
    .notEmpty()
    .withMessage('Subject ID is required')
    .isMongoId()
    .withMessage('Invalid subject ID'),
  
  body('session')
    .notEmpty()
    .withMessage('Session ID is required')
    .isMongoId()
    .withMessage('Invalid session ID'),
  
  body('status')
    .isIn(['present', 'absent', 'late'])
    .withMessage('Status must be present, absent, or late'),
];

// Query Pagination Validation
const validatePagination = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive number'),
  
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
];

module.exports = {
  validateCreateClass,
  validateCreateSubject,
  validateCreateEnrollment,
  validateCreateSession,
  validateMarkAttendance,
  validatePagination,
};
