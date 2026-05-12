const Session = require('../models/Session');

class SessionService {
  // Create session
  static async createSession(sessionData) {
    try {
      const newSession = new Session(sessionData);
      await newSession.save();
      return newSession.populate([
        { path: 'subject', select: 'subjectName subjectCode' },
        { path: 'class', select: 'className semester division' },
        { path: 'teacher', select: 'fullName email' },
      ]);
    } catch (error) {
      throw error;
    }
  }

  // Get all sessions with pagination
  static async getAllSessions(filters = {}, page = 1, limit = 10) {
    try {
      const skip = (page - 1) * limit;
      const query = {};

      if (filters.subject) query.subject = filters.subject;
      if (filters.class) query.class = filters.class;
      if (filters.teacher) query.teacher = filters.teacher;
      if (filters.status) query.status = filters.status;
      if (filters.date) {
        const date = new Date(filters.date);
        query.date = {
          $gte: new Date(date.setHours(0, 0, 0, 0)),
          $lt: new Date(date.setHours(23, 59, 59, 999)),
        };
      }

      const sessions = await Session.find(query)
        .populate('subject', 'subjectName subjectCode')
        .populate('class', 'className semester division')
        .populate('teacher', 'fullName email')
        .skip(skip)
        .limit(limit)
        .sort({ date: -1, startTime: -1 });

      const total = await Session.countDocuments(query);

      return {
        sessions,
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

  // Get session by ID
  static async getSessionById(sessionId) {
    try {
      const session = await Session.findById(sessionId)
        .populate('subject', 'subjectName subjectCode credits')
        .populate('class', 'className semester division academicYear')
        .populate('teacher', 'fullName email phone');

      if (!session) {
        throw new Error('Session not found');
      }
      return session;
    } catch (error) {
      throw error;
    }
  }

  // Get teacher sessions
  static async getTeacherSessions(teacherId, page = 1, limit = 10) {
    try {
      const skip = (page - 1) * limit;
      const sessions = await Session.find({ teacher: teacherId })
        .populate('subject', 'subjectName subjectCode')
        .populate('class', 'className semester division')
        .skip(skip)
        .limit(limit)
        .sort({ date: -1 });

      const total = await Session.countDocuments({ teacher: teacherId });

      return {
        sessions,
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

  // Get class sessions
  static async getClassSessions(classId, date = null) {
    try {
      const query = { class: classId };

      if (date) {
        const sessionDate = new Date(date);
        query.date = {
          $gte: new Date(sessionDate.setHours(0, 0, 0, 0)),
          $lt: new Date(sessionDate.setHours(23, 59, 59, 999)),
        };
      }

      const sessions = await Session.find(query)
        .populate('subject', 'subjectName subjectCode')
        .populate('teacher', 'fullName email')
        .sort({ date: -1, startTime: 1 });

      return sessions;
    } catch (error) {
      throw error;
    }
  }

  // Update session
  static async updateSession(sessionId, updateData) {
    try {
      const allowedFields = ['status', 'remarks', 'totalStudents'];
      const filteredData = {};

      allowedFields.forEach((field) => {
        if (updateData[field] !== undefined) {
          filteredData[field] = updateData[field];
        }
      });

      const session = await Session.findByIdAndUpdate(sessionId, filteredData, {
        new: true,
        runValidators: true,
      }).populate([
        { path: 'subject', select: 'subjectName subjectCode' },
        { path: 'class', select: 'className semester division' },
        { path: 'teacher', select: 'fullName email' },
      ]);

      if (!session) {
        throw new Error('Session not found');
      }
      return session;
    } catch (error) {
      throw error;
    }
  }

  // Update attendance counts
  static async updateAttendanceCounts(sessionId, counts) {
    try {
      const session = await Session.findByIdAndUpdate(
        sessionId,
        {
          presentCount: counts.presentCount,
          absentCount: counts.absentCount,
          lateCount: counts.lateCount,
        },
        { new: true }
      );

      if (!session) {
        throw new Error('Session not found');
      }
      return session;
    } catch (error) {
      throw error;
    }
  }

  // Delete session
  static async deleteSession(sessionId) {
    try {
      const session = await Session.findByIdAndDelete(sessionId);
      if (!session) {
        throw new Error('Session not found');
      }
      return session;
    } catch (error) {
      throw error;
    }
  }

  // Get today's sessions
  static async getTodaySessions() {
    try {
      const today = new Date();
      const sessions = await Session.find({
        date: {
          $gte: new Date(today.setHours(0, 0, 0, 0)),
          $lt: new Date(today.setHours(23, 59, 59, 999)),
        },
      })
        .populate('subject', 'subjectName subjectCode')
        .populate('class', 'className')
        .populate('teacher', 'fullName')
        .sort({ startTime: 1 });

      return sessions;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = SessionService;
