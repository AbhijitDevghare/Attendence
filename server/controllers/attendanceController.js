const { sendResponse, sendPaginatedResponse } = require('../utils/responseUtils');
const AttendanceService = require('../services/attendanceService');

class AttendanceController {
  // Mark attendance
  static async markAttendance(req, res, next) {
    try {
      const attendance = await AttendanceService.markAttendance(req.body);
      return sendResponse(res, 201, true, 'Attendance marked successfully', attendance);
    } catch (error) {
      next(error);
    }
  }

  // Bulk mark attendance
  static async bulkMarkAttendance(req, res, next) {
    try {
      const { attendanceList } = req.body;
      const result = await AttendanceService.bulkMarkAttendance(attendanceList);
      return sendResponse(
        res,
        201,
        true,
        `${result.length} attendance records created successfully`,
        result
      );
    } catch (error) {
      next(error);
    }
  }

  // Get attendance by ID
  static async getAttendanceById(req, res, next) {
    try {
      const attendance = await AttendanceService.getAttendanceById(req.params.attendanceId);
      return sendResponse(res, 200, true, 'Attendance fetched successfully', attendance);
    } catch (error) {
      next(error);
    }
  }

  // Update attendance
  static async updateAttendance(req, res, next) {
    try {
      const attendance = await AttendanceService.updateAttendance(
        req.params.attendanceId,
        req.body
      );
      return sendResponse(res, 200, true, 'Attendance updated successfully', attendance);
    } catch (error) {
      next(error);
    }
  }

  // Delete attendance
  static async deleteAttendance(req, res, next) {
    try {
      await AttendanceService.deleteAttendance(req.params.attendanceId);
      return sendResponse(res, 200, true, 'Attendance deleted successfully');
    } catch (error) {
      next(error);
    }
  }

  // Get student subject attendance
  static async getStudentSubjectAttendance(req, res, next) {
    try {
      const result = await AttendanceService.getStudentSubjectAttendance(
        req.params.studentId,
        req.params.subjectId
      );
      return sendResponse(res, 200, true, 'Student attendance fetched successfully', result);
    } catch (error) {
      next(error);
    }
  }

  // Get all student attendance
  static async getStudentAttendance(req, res, next) {
    try {
      const { page = 1, limit = 10 } = req.query;
      const result = await AttendanceService.getStudentAttendance(
        req.params.studentId,
        parseInt(page),
        parseInt(limit)
      );

      return sendPaginatedResponse(
        res,
        200,
        true,
        'Student attendance fetched successfully',
        result.records,
        result.pagination
      );
    } catch (error) {
      next(error);
    }
  }

  // Get subject attendance
  static async getSubjectAttendance(req, res, next) {
    try {
      const { page = 1, limit = 10 } = req.query;
      const result = await AttendanceService.getSubjectAttendance(
        req.params.subjectId,
        parseInt(page),
        parseInt(limit)
      );

      return sendPaginatedResponse(
        res,
        200,
        true,
        'Subject attendance fetched successfully',
        result.records,
        result.pagination
      );
    } catch (error) {
      next(error);
    }
  }

  // Get session attendance
  static async getSessionAttendance(req, res, next) {
    try {
      const result = await AttendanceService.getSessionAttendance(req.params.sessionId);
      return sendResponse(res, 200, true, 'Session attendance fetched successfully', result);
    } catch (error) {
      next(error);
    }
  }

  // Get monthly attendance report
  static async getMonthlyReport(req, res, next) {
    try {
      const { month, year } = req.query;
      const result = await AttendanceService.getMonthlyAttendanceReport(
        req.params.studentId,
        req.params.subjectId,
        parseInt(month),
        parseInt(year)
      );
      return sendResponse(res, 200, true, 'Monthly report generated successfully', result);
    } catch (error) {
      next(error);
    }
  }

  // Get attendance percentage
  static async getAttendancePercentage(req, res, next) {
    try {
      const { subjectId } = req.query;
      const result = await AttendanceService.getStudentAttendancePercentage(
        req.params.studentId,
        subjectId
      );
      return sendResponse(res, 200, true, 'Attendance percentage calculated', result);
    } catch (error) {
      next(error);
    }
  }

  // Get class attendance summary
  static async getClassAttendanceSummary(req, res, next) {
    try {
      const { date } = req.query;
      const result = await AttendanceService.getClassAttendanceSummary(
        req.params.classId,
        new Date(date)
      );
      return sendResponse(res, 200, true, 'Class attendance summary fetched successfully', result);
    } catch (error) {
      next(error);
    }
  }

  // Get absentee list
  static async getAbsenteeList(req, res, next) {
    try {
      const { limit = 10 } = req.query;
      const result = await AttendanceService.getAbsenteeList(req.params.subjectId, parseInt(limit));
      return sendResponse(res, 200, true, 'Absentee list fetched successfully', result);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AttendanceController;
