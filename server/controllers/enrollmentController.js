const { sendResponse, sendPaginatedResponse } = require('../utils/responseUtils');
const EnrollmentService = require('../services/enrollmentService');

class EnrollmentController {
  // Create enrollment
  static async createEnrollment(req, res, next) {
    try {
      const enrollment = await EnrollmentService.createEnrollment(req.body);
      return sendResponse(res, 201, true, 'Enrollment created successfully', enrollment);
    } catch (error) {
      next(error);
    }
  }

  // Get all enrollments
  static async getAllEnrollments(req, res, next) {
    try {
      const { page = 1, limit = 10, student, class: classId, semester, academicYear } = req.query;
      const result = await EnrollmentService.getAllEnrollments(
        { student, class: classId, semester, academicYear },
        parseInt(page),
        parseInt(limit)
      );

      return sendPaginatedResponse(
        res,
        200,
        true,
        'Enrollments fetched successfully',
        result.enrollments,
        result.pagination
      );
    } catch (error) {
      next(error);
    }
  }

  // Get enrollment by ID
  static async getEnrollmentById(req, res, next) {
    try {
      const enrollment = await EnrollmentService.getEnrollmentById(req.params.enrollmentId);
      return sendResponse(res, 200, true, 'Enrollment fetched successfully', enrollment);
    } catch (error) {
      next(error);
    }
  }

  // Get student enrollments
  static async getStudentEnrollments(req, res, next) {
    try {
      const enrollments = await EnrollmentService.getStudentEnrollments(req.params.studentId);
      return sendResponse(res, 200, true, 'Student enrollments fetched successfully', enrollments);
    } catch (error) {
      next(error);
    }
  }

  // Get class enrollments
  static async getClassEnrollments(req, res, next) {
    try {
      const enrollments = await EnrollmentService.getClassEnrollments(req.params.classId);
      return sendResponse(res, 200, true, 'Class enrollments fetched successfully', enrollments);
    } catch (error) {
      next(error);
    }
  }

  // Update enrollment
  static async updateEnrollment(req, res, next) {
    try {
      const enrollment = await EnrollmentService.updateEnrollment(
        req.params.enrollmentId,
        req.body
      );
      return sendResponse(res, 200, true, 'Enrollment updated successfully', enrollment);
    } catch (error) {
      next(error);
    }
  }

  // Assign subjects to enrollment
  static async assignSubjects(req, res, next) {
    try {
      const { subjects } = req.body;
      const enrollment = await EnrollmentService.assignSubjects(
        req.params.enrollmentId,
        subjects
      );
      return sendResponse(res, 200, true, 'Subjects assigned successfully', enrollment);
    } catch (error) {
      next(error);
    }
  }

  // Delete enrollment
  static async deleteEnrollment(req, res, next) {
    try {
      await EnrollmentService.deleteEnrollment(req.params.enrollmentId);
      return sendResponse(res, 200, true, 'Enrollment deleted successfully');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = EnrollmentController;
