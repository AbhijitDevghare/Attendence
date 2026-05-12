// Attendance Calculation Utility
const calculateAttendancePercentage = (totalSessions, presentCount, lateCount = 0) => {
  if (totalSessions === 0) return 0;
  const effectivePresent = presentCount + (lateCount * 0.5);
  return parseFloat(((effectivePresent / totalSessions) * 100).toFixed(2));
};

// Get Attendance Status
const getAttendanceStatus = (percentage) => {
  if (percentage >= 75) return 'Good';
  if (percentage >= 60) return 'Average';
  if (percentage >= 50) return 'Warning';
  return 'Critical';
};

// Generate Absentee Report
const generateAbsenteeReport = (attendanceRecords) => {
  const absentees = attendanceRecords.filter((record) => record.status === 'absent');
  return {
    totalAbsent: absentees.length,
    absentees: absentees.map((record) => ({
      studentId: record.student,
      date: record.createdAt,
      subject: record.subject,
    })),
  };
};

// Get Date Range
const getDateRange = (days = 30) => {
  const endDate = new Date();
  const startDate = new Date(endDate.getTime() - days * 24 * 60 * 60 * 1000);
  return { startDate, endDate };
};

// Format Date
const formatDate = (date) => {
  return new Date(date).toISOString().split('T')[0];
};

module.exports = {
  calculateAttendancePercentage,
  getAttendanceStatus,
  generateAbsenteeReport,
  getDateRange,
  formatDate,
};
