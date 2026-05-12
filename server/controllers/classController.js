const { sendResponse, sendPaginatedResponse } = require('../utils/responseUtils');
const ClassService = require('../services/classService');

class ClassController {
  // Create class
  static async createClass(req, res, next) {
    try {
      const classData = await ClassService.createClass(req.body);
      return sendResponse(res, 201, true, 'Class created successfully', classData);
    } catch (error) {
      next(error);
    }
  }

  // Get all classes
  static async getAllClasses(req, res, next) {
    try {
      const { page = 1, limit = 10, semester, division, academicYear } = req.query;
      const result = await ClassService.getAllClasses(
        { semester, division, academicYear },
        parseInt(page),
        parseInt(limit)
      );

      return sendPaginatedResponse(
        res,
        200,
        true,
        'Classes fetched successfully',
        result.classes,
        result.pagination
      );
    } catch (error) {
      next(error);
    }
  }

  // Get class by ID
  static async getClassById(req, res, next) {
    try {
      const classData = await ClassService.getClassById(req.params.classId);
      return sendResponse(res, 200, true, 'Class fetched successfully', classData);
    } catch (error) {
      next(error);
    }
  }

  // Update class
  static async updateClass(req, res, next) {
    try {
      const classData = await ClassService.updateClass(req.params.classId, req.body);
      return sendResponse(res, 200, true, 'Class updated successfully', classData);
    } catch (error) {
      next(error);
    }
  }

  // Delete class
  static async deleteClass(req, res, next) {
    try {
      await ClassService.deleteClass(req.params.classId);
      return sendResponse(res, 200, true, 'Class deleted successfully');
    } catch (error) {
      next(error);
    }
  }

  // Get classes by semester
  static async getClassesBySemester(req, res, next) {
    try {
      const { semester } = req.params;
      const classes = await ClassService.getClassesBySemester(parseInt(semester));
      return sendResponse(res, 200, true, 'Classes fetched successfully', classes);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = ClassController;
