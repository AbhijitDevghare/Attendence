const Attendance = require('../models/Attendance');
const Session = require('../models/Session');
const { calculateAttendancePercentage, getDateRange } = require('../utils/attendanceUtils');

class AttendanceService {
  // Mark attendance
  static async markAttendance(attendanceData) {
    try {
      const newAttendance = new Attendance(attendanceData);
      await newAttendance.save();
      return newAttendance.populate([
        { path: 'student', select: 'fullName email' },
        { path: 'subject', select: 'subjectName subjectCode' },
        { path: 'session', select: 'date startTime endTime' },
        { path: 'markedBy', select: 'fullName email' },
      ]);
    } catch (error) {
      throw error;
    }
  }

  // Get attendance by ID
  static async getAttendanceById(attendanceId) {
    try {
      const attendance = await Attendance.findById(attendanceId)
        .populate('student', 'fullName email')
        .populate('subject', 'subjectName subjectCode')
        .populate('session', 'date startTime endTime')
        .populate('markedBy', 'fullName email');

      if (!attendance) {
        throw new Error('Attendance record not found');
      }
      return attendance;
    } catch (error) {
      throw error;
    }
  }

  // Update attendance
  static async updateAttendance(attendanceId, updateData) {
    try {
      const allowedFields = ['status', 'remarks'];
      const filteredData = {};

      allowedFields.forEach((field) => {
        if (updateData[field] !== undefined) {
          filteredData[field] = updateData[field];
        }
      });

      const attendance = await Attendance.findByIdAndUpdate(
        attendanceId,
        filteredData,
        { new: true, runValidators: true }
      ).populate([
        { path: 'student', select: 'fullName email' },
        { path: 'subject', select: 'subjectName subjectCode' },
        { path: 'session', select: 'date startTime endTime' },
        { path: 'markedBy', select: 'fullName email' },
      ]);

      if (!attendance) {
        throw new Error('Attendance record not found');
      }
      return attendance;
    } catch (error) {
      throw error;
    }
  }

  // Delete attendance
  static async deleteAttendance(attendanceId) {
    try {
      const attendance = await Attendance.findByIdAndDelete(attendanceId);
      if (!attendance) {
        throw new Error('Attendance record not found');
      }
      return attendance;
    } catch (error) {
      throw error;
    }
  }

  // Get attendance by student and subject
  static async getStudentSubjectAttendance(studentId, subjectId) {
    try {
      const attendanceRecords = await Attendance.find({ student: studentId, subject: subjectId })
        .populate('session', 'date startTime endTime')
        .sort({ 'session.date': -1 });

      const totalSessions = attendanceRecords.length;
      const presentCount = attendanceRecords.filter((a) => a.status === 'present').length;
      const lateCount = attendanceRecords.filter((a) => a.status === 'late').length;
      const absentCount = attendanceRecords.filter((a) => a.status === 'absent').length;

      const percentage = calculateAttendancePercentage(totalSessions, presentCount, lateCount);

      return {
        studentId,
        subjectId,
        totalSessions,
        presentCount,
        lateCount,
        absentCount,
        percentage,
        records: attendanceRecords,
      };
    } catch (error) {
      throw error;
    }
  }

  // Get all student attendance
  static async getStudentAttendance(studentId, page = 1, limit = 10) {
    try {
      const skip = (page - 1) * limit;
      const records = await Attendance.find({ student: studentId })
        .populate('subject', 'subjectName subjectCode')
        .populate('session', 'date startTime')
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 });

      const total = await Attendance.countDocuments({ student: studentId });

      return {
        records,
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

  // Get subject attendance
  static async getSubjectAttendance(subjectId, page = 1, limit = 10) {
    try {
      const skip = (page - 1) * limit;
      const records = await Attendance.find({ subject: subjectId })
        .populate('student', 'fullName email')
        .populate('session', 'date startTime')
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 });

      const total = await Attendance.countDocuments({ subject: subjectId });
      const presentCount = await Attendance.countDocuments({ subject: subjectId, status: 'present' });
      const absentCount = await Attendance.countDocuments({ subject: subjectId, status: 'absent' });
      const lateCount = await Attendance.countDocuments({ subject: subjectId, status: 'late' });

      return {
        records,
        stats: {
          total,
          presentCount,
          absentCount,
          lateCount,
        },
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

  // Get session attendance
  static async getSessionAttendance(sessionId) {
    try {
      const records = await Attendance.find({ session: sessionId })
        .populate('student', 'fullName email')
        .populate('markedBy', 'fullName');

      const presentCount = records.filter((a) => a.status === 'present').length;
      const absentCount = records.filter((a) => a.status === 'absent').length;
      const lateCount = records.filter((a) => a.status === 'late').length;

      return {
        sessionId,
        totalMarked: records.length,
        presentCount,
        absentCount,
        lateCount,
        records,
      };
    } catch (error) {
      throw error;
    }
  }

  // Get monthly attendance report
  static async getMonthlyAttendanceReport(studentId, subjectId, month, year) {
    try {
      const startDate = new Date(year, month - 1, 1);
      const endDate = new Date(year, month, 0);

      const records = await Attendance.find({
        student: studentId,
        subject: subjectId,
        createdAt: { $gte: startDate, $lte: endDate },
      })
        .populate('session', 'date startTime')
        .sort({ 'session.date': 1 });

      const totalSessions = records.length;
      const presentCount = records.filter((a) => a.status === 'present').length;
      const lateCount = records.filter((a) => a.status === 'late').length;
      const absentCount = records.filter((a) => a.status === 'absent').length;

      const percentage = calculateAttendancePercentage(totalSessions, presentCount, lateCount);

      return {
        month,
        year,
        totalSessions,
        presentCount,
        lateCount,
        absentCount,
        percentage,
        records,
      };
    } catch (error) {
      throw error;
    }
  }

  // Get attendance percentage by student
  static async getStudentAttendancePercentage(studentId, subjectId = null) {
    try {
      const query = { student: studentId };
      if (subjectId) query.subject = subjectId;

      const records = await Attendance.find(query);

      const totalSessions = records.length;
      const presentCount = records.filter((a) => a.status === 'present').length;
      const lateCount = records.filter((a) => a.status === 'late').length;

      const percentage = calculateAttendancePercentage(totalSessions, presentCount, lateCount);

      return {
        studentId,
        subjectId: subjectId || 'all',
        totalSessions,
        presentCount,
        lateCount,
        absentCount: records.filter((a) => a.status === 'absent').length,
        percentage,
      };
    } catch (error) {
      throw error;
    }
  }

  // Get class attendance summary
  static async getClassAttendanceSummary(classId, date) {
    try {
      const sessions = await Session.find({
        class: classId,
        date: {
          $gte: new Date(date.setHours(0, 0, 0, 0)),
          $lt: new Date(date.setHours(23, 59, 59, 999)),
        },
      });

      const summary = [];
      for (const session of sessions) {
        const attendance = await this.getSessionAttendance(session._id);
        summary.push({
          session: session.toObject(),
          attendance,
        });
      }

      return summary;
    } catch (error) {
      throw error;
    }
  }

  // Bulk mark attendance
  static async bulkMarkAttendance(attendanceList) {
    try {
      const result = await Attendance.insertMany(attendanceList);
      return result;
    } catch (error) {
      throw error;
    }
  }

  // Get absentee list
  static async getAbsenteeList(subjectId, limit = 10) {
    try {
      const absentees = await Attendance.aggregate([
        { $match: { subject: require('mongoose').Types.ObjectId(subjectId), status: 'absent' } },
        { $group: { _id: '$student', absentCount: { $sum: 1 } } },
        { $sort: { absentCount: -1 } },
        { $limit: limit },
        { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'student' } },
      ]);

      return absentees;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = AttendanceService;
