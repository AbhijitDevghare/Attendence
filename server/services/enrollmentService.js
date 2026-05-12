const Enrollment = require('../models/Enrollment');

class EnrollmentService {
  // Create enrollment
  static async createEnrollment(enrollmentData) {
    try {
      const newEnrollment = new Enrollment(enrollmentData);
      await newEnrollment.save();
      return newEnrollment.populate([
        { path: 'student', select: 'fullName email' },
        { path: 'class', select: 'className semester division' },
        { path: 'subjects', select: 'subjectName subjectCode' },
      ]);
    } catch (error) {
      throw error;
    }
  }

  // Get all enrollments with pagination
  static async getAllEnrollments(filters = {}, page = 1, limit = 10) {
    try {
      const skip = (page - 1) * limit;
      const query = { isActive: true };

      if (filters.student) query.student = filters.student;
      if (filters.class) query.class = filters.class;
      if (filters.semester) query.semester = filters.semester;
      if (filters.academicYear) query.academicYear = filters.academicYear;

      const enrollments = await Enrollment.find(query)
        .populate('student', 'fullName email')
        .populate('class', 'className semester division')
        .populate('subjects', 'subjectName subjectCode')
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 });

      const total = await Enrollment.countDocuments(query);

      return {
        enrollments,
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

  // Get enrollment by ID
  static async getEnrollmentById(enrollmentId) {
    try {
      const enrollment = await Enrollment.findById(enrollmentId)
        .populate('student', 'fullName email phone')
        .populate('class', 'className semester division academicYear')
        .populate('subjects', 'subjectName subjectCode credits');

      if (!enrollment) {
        throw new Error('Enrollment not found');
      }
      return enrollment;
    } catch (error) {
      throw error;
    }
  }

  // Get student enrollments
  static async getStudentEnrollments(studentId) {
    try {
      const enrollments = await Enrollment.find({ student: studentId, isActive: true })
        .populate('class', 'className semester division academicYear')
        .populate('subjects', 'subjectName subjectCode')
        .sort({ createdAt: -1 });
      return enrollments;
    } catch (error) {
      throw error;
    }
  }

  // Get class enrollments
  static async getClassEnrollments(classId) {
    try {
      const enrollments = await Enrollment.find({ class: classId, isActive: true })
        .populate('student', 'fullName email')
        .populate('subjects', 'subjectName subjectCode')
        .sort({ createdAt: -1 });
      return enrollments;
    } catch (error) {
      throw error;
    }
  }

  // Update enrollment
  static async updateEnrollment(enrollmentId, updateData) {
    try {
      const allowedFields = ['subjects', 'isActive'];
      const filteredData = {};

      allowedFields.forEach((field) => {
        if (updateData[field] !== undefined) {
          filteredData[field] = updateData[field];
        }
      });

      const enrollment = await Enrollment.findByIdAndUpdate(enrollmentId, filteredData, {
        new: true,
        runValidators: true,
      }).populate([
        { path: 'student', select: 'fullName email' },
        { path: 'class', select: 'className semester division' },
        { path: 'subjects', select: 'subjectName subjectCode' },
      ]);

      if (!enrollment) {
        throw new Error('Enrollment not found');
      }
      return enrollment;
    } catch (error) {
      throw error;
    }
  }

  // Delete enrollment
  static async deleteEnrollment(enrollmentId) {
    try {
      const enrollment = await Enrollment.findByIdAndDelete(enrollmentId);
      if (!enrollment) {
        throw new Error('Enrollment not found');
      }
      return enrollment;
    } catch (error) {
      throw error;
    }
  }

  // Assign subjects to enrollment
  static async assignSubjects(enrollmentId, subjectIds) {
    try {
      const enrollment = await Enrollment.findByIdAndUpdate(
        enrollmentId,
        { subjects: subjectIds },
        { new: true, runValidators: true }
      ).populate([
        { path: 'student', select: 'fullName email' },
        { path: 'class', select: 'className semester division' },
        { path: 'subjects', select: 'subjectName subjectCode' },
      ]);

      if (!enrollment) {
        throw new Error('Enrollment not found');
      }
      return enrollment;
    } catch (error) {
      throw error;
    }
  }

  // Count enrollments in class
  static async countClassEnrollments(classId) {
    try {
      const count = await Enrollment.countDocuments({ class: classId, isActive: true });
      return count;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = EnrollmentService;
