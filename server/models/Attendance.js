const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Student is required'],
    },
    subject: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subject',
      required: [true, 'Subject is required'],
    },
    session: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Session',
      required: [true, 'Session is required'],
    },
    status: {
      type: String,
      enum: ['present', 'absent', 'late'],
      required: [true, 'Attendance status is required'],
    },
    markedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Marked by teacher is required'],
    },
    remarks: {
      type: String,
      default: null,
    },
    markedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Ensure unique attendance per student per session
attendanceSchema.index({ student: 1, session: 1 }, { unique: true });
attendanceSchema.index({ student: 1, subject: 1 });
attendanceSchema.index({ session: 1 });
attendanceSchema.index({ subject: 1, markedAt: -1 });

module.exports = mongoose.model('Attendance', attendanceSchema);
