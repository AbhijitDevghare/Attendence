const { sendResponse, sendPaginatedResponse } = require('../utils/responseUtils');
const SubjectService = require('../services/subjectService');

class SubjectController {
  // Create subject
  static async createSubject(req, res, next) {
    try {
      const subject = await SubjectService.createSubject(req.body);
      return sendResponse(res, 201, true, 'Subject created successfully', subject);
    } catch (error) {
      next(error);
    }
  }

  // Get all subjects
  static async getAllSubjects(req, res, next) {
    try {
      const { page = 1, limit = 10, class: classId, teacher, semester } = req.query;
      const result = await SubjectService.getAllSubjects(
        { class: classId, teacher, semester },
        parseInt(page),
        parseInt(limit)
      );

      return sendPaginatedResponse(
        res,
        200,
        true,
        'Subjects fetched successfully',
        result.subjects,
        result.pagination
      );
    } catch (error) {
      next(error);
    }
  }

  // Get subject by ID
  static async getSubjectById(req, res, next) {
    try {
      const subject = await SubjectService.getSubjectById(req.params.subjectId);
      return sendResponse(res, 200, true, 'Subject fetched successfully', subject);
    } catch (error) {
      next(error);
    }
  }

  // Get subjects by class
  static async getSubjectsByClass(req, res, next) {
    try {
      const subjects = await SubjectService.getSubjectsByClass(req.params.classId);
      return sendResponse(res, 200, true, 'Subjects fetched successfully', subjects);
    } catch (error) {
      next(error);
    }
  }

  // Get subjects by teacher
  static async getSubjectsByTeacher(req, res, next) {
    try {
      const subjects = await SubjectService.getSubjectsByTeacher(req.params.teacherId);
      return sendResponse(res, 200, true, 'Subjects fetched successfully', subjects);
    } catch (error) {
      next(error);
    }
  }

  // Update subject
  static async updateSubject(req, res, next) {
    try {
      const subject = await SubjectService.updateSubject(req.params.subjectId, req.body);
      return sendResponse(res, 200, true, 'Subject updated successfully', subject);
    } catch (error) {
      next(error);
    }
  }

  // Assign teacher to subject
  static async assignTeacher(req, res, next) {
    try {
      const { teacherId } = req.body;
      const subject = await SubjectService.assignTeacher(req.params.subjectId, teacherId);
      return sendResponse(res, 200, true, 'Teacher assigned successfully', subject);
    } catch (error) {
      next(error);
    }
  }

  // Delete subject
  static async deleteSubject(req, res, next) {
    try {
      await SubjectService.deleteSubject(req.params.subjectId);
      return sendResponse(res, 200, true, 'Subject deleted successfully');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = SubjectController;
