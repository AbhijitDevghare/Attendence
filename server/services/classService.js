const Class = require('../models/Class');

class ClassService {
  // Create class
  static async createClass(classData) {
    try {
      const newClass = new Class(classData);
      await newClass.save();
      return newClass.populate('classTeacher', 'fullName email');
    } catch (error) {
      throw error;
    }
  }

  // Get all classes with pagination
  static async getAllClasses(filters = {}, page = 1, limit = 10) {
    try {
      const skip = (page - 1) * limit;
      const query = { isActive: true };

      if (filters.semester) query.semester = filters.semester;
      if (filters.division) query.division = filters.division;
      if (filters.academicYear) query.academicYear = filters.academicYear;

      const classes = await Class.find(query)
        .populate('classTeacher', 'fullName email')
        .skip(skip)
        .limit(limit)
        .sort({ academicYear: -1, semester: 1 });

      const total = await Class.countDocuments(query);

      return {
        classes,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      };
    } catch (error) {
      throw error;
    }
  }

  // Get class by ID
  static async getClassById(classId) {
    try {
      const classData = await Class.findById(classId)
        .populate('classTeacher', 'fullName email phone');

      if (!classData) {
        throw new Error('Class not found');
      }
      return classData;
    } catch (error) {
      throw error;
    }
  }

  // Update class
  static async updateClass(classId, updateData) {
    try {
      const allowedFields = ['className', 'classTeacher', 'isActive'];
      const filteredData = {};

      allowedFields.forEach((field) => {
        if (updateData[field] !== undefined) {
          filteredData[field] = updateData[field];
        }
      });

      const classData = await Class.findByIdAndUpdate(classId, filteredData, {
        new: true,
        runValidators: true,
      }).populate('classTeacher', 'fullName email');

      if (!classData) {
        throw new Error('Class not found');
      }
      return classData;
    } catch (error) {
      throw error;
    }
  }

  // Delete class
  static async deleteClass(classId) {
    try {
      const classData = await Class.findByIdAndDelete(classId);
      if (!classData) {
        throw new Error('Class not found');
      }
      return classData;
    } catch (error) {
      throw error;
    }
  }

  // Get classes by semester
  static async getClassesBySemester(semester) {
    try {
      const classes = await Class.find({ semester, isActive: true })
        .populate('classTeacher', 'fullName email')
        .sort({ division: 1 });
      return classes;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = ClassService;
