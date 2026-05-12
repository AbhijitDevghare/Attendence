const { sendResponse, sendPaginatedResponse } = require('../utils/responseUtils');
const SessionService = require('../services/sessionService');

class SessionController {
  // Create session
  static async createSession(req, res, next) {
    try {
      const session = await SessionService.createSession(req.body);
      return sendResponse(res, 201, true, 'Session created successfully', session);
    } catch (error) {
      next(error);
    }
  }

  // Get all sessions
  static async getAllSessions(req, res, next) {
    try {
      const { page = 1, limit = 10, subject, class: classId, teacher, status, date } = req.query;
      const result = await SessionService.getAllSessions(
        { subject, class: classId, teacher, status, date },
        parseInt(page),
        parseInt(limit)
      );

      return sendPaginatedResponse(
        res,
        200,
        true,
        'Sessions fetched successfully',
        result.sessions,
        result.pagination
      );
    } catch (error) {
      next(error);
    }
  }

  // Get session by ID
  static async getSessionById(req, res, next) {
    try {
      const session = await SessionService.getSessionById(req.params.sessionId);
      return sendResponse(res, 200, true, 'Session fetched successfully', session);
    } catch (error) {
      next(error);
    }
  }

  // Get teacher sessions
  static async getTeacherSessions(req, res, next) {
    try {
      const { page = 1, limit = 10 } = req.query;
      const result = await SessionService.getTeacherSessions(
        req.params.teacherId,
        parseInt(page),
        parseInt(limit)
      );

      return sendPaginatedResponse(
        res,
        200,
        true,
        'Teacher sessions fetched successfully',
        result.sessions,
        result.pagination
      );
    } catch (error) {
      next(error);
    }
  }

  // Get class sessions
  static async getClassSessions(req, res, next) {
    try {
      const { date } = req.query;
      const sessions = await SessionService.getClassSessions(req.params.classId, date);
      return sendResponse(res, 200, true, 'Class sessions fetched successfully', sessions);
    } catch (error) {
      next(error);
    }
  }

  // Update session
  static async updateSession(req, res, next) {
    try {
      const session = await SessionService.updateSession(req.params.sessionId, req.body);
      return sendResponse(res, 200, true, 'Session updated successfully', session);
    } catch (error) {
      next(error);
    }
  }

  // Delete session
  static async deleteSession(req, res, next) {
    try {
      await SessionService.deleteSession(req.params.sessionId);
      return sendResponse(res, 200, true, 'Session deleted successfully');
    } catch (error) {
      next(error);
    }
  }

  // Get today's sessions
  static async getTodaySessions(req, res, next) {
    try {
      const sessions = await SessionService.getTodaySessions();
      return sendResponse(res, 200, true, "Today's sessions fetched successfully", sessions);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = SessionController;
