const Subject = require('../models/Subject');

class SubjectService {
  // Create subject
  static async createSubject(subjectData) {
    try {
      const newSubject = new Subject(subjectData);
      await newSubject.save();
      return newSubject.populate([
        { path: 'teacher', select: 'fullName email' },
        { path: 'class', select: 'className semester division' },
      ]);
    } catch (error) {
      throw error;
    }
  }

  // Get all subjects with pagination
  static async getAllSubjects(filters = {}, page = 1, limit = 10) {
    try {
      const skip = (page - 1) * limit;
      const query = { isActive: true };

      if (filters.class) query.class = filters.class;
      if (filters.teacher) query.teacher = filters.teacher;
      if (filters.semester) query.semester = filters.semester;

      const subjects = await Subject.find(query)
        .populate('teacher', 'fullName email')
        .populate('class', 'className semester division')
        .skip(skip)
        .limit(limit)
        .sort({ subjectCode: 1 });

      const total = await Subject.countDocuments(query);

      return {
        subjects,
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

  // Get subject by ID
  static async getSubjectById(subjectId) {
    try {
      const subject = await Subject.findById(subjectId)
        .populate('teacher', 'fullName email phone')
        .populate('class', 'className semester division academicYear');

      if (!subject) {
        throw new Error('Subject not found');
      }
      return subject;
    } catch (error) {
      throw error;
    }
  }

  // Get subjects by class
  static async getSubjectsByClass(classId) {
    try {
      const subjects = await Subject.find({ class: classId, isActive: true })
        .populate('teacher', 'fullName email')
        .sort({ subjectCode: 1 });
      return subjects;
    } catch (error) {
      throw error;
    }
  }

  // Get subjects by teacher
  static async getSubjectsByTeacher(teacherId) {
    try {
      const subjects = await Subject.find({ teacher: teacherId, isActive: true })
        .populate('class', 'className semester division')
        .sort({ subjectCode: 1 });
      return subjects;
    } catch (error) {
      throw error;
    }
  }

  // Update subject
  static async updateSubject(subjectId, updateData) {
    try {
      const allowedFields = ['subjectName', 'teacher', 'credits', 'isActive'];
      const filteredData = {};

      allowedFields.forEach((field) => {
        if (updateData[field] !== undefined) {
          filteredData[field] = updateData[field];
        }
      });

      const subject = await Subject.findByIdAndUpdate(subjectId, filteredData, {
        new: true,
        runValidators: true,
      }).populate([
        { path: 'teacher', select: 'fullName email' },
        { path: 'class', select: 'className semester division' },
      ]);

      if (!subject) {
        throw new Error('Subject not found');
      }
      return subject;
    } catch (error) {
      throw error;
    }
  }

  // Delete subject
  static async deleteSubject(subjectId) {
    try {
      const subject = await Subject.findByIdAndDelete(subjectId);
      if (!subject) {
        throw new Error('Subject not found');
      }
      return subject;
    } catch (error) {
      throw error;
    }
  }

  // Assign teacher to subject
  static async assignTeacher(subjectId, teacherId) {
    try {
      const subject = await Subject.findByIdAndUpdate(
        subjectId,
        { teacher: teacherId },
        { new: true, runValidators: true }
      ).populate([
        { path: 'teacher', select: 'fullName email' },
        { path: 'class', select: 'className semester division' },
      ]);

      if (!subject) {
        throw new Error('Subject not found');
      }
      return subject;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = SubjectService;
