const mongoose = require('mongoose');

const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const TIME_24H_REGEX = /^([01]\d|2[0-3]):([0-5]\d)$/;

const timetableSchema = new mongoose.Schema(
  {
    subjectCode: { type: String, required: true, trim: true, uppercase: true },
    subjectName: { type: String, required: true, trim: true },
    facultyName: { type: String, required: true, trim: true },
    day: { type: String, required: true, enum: DAYS_OF_WEEK },
    startTime: { type: String, required: true, match: TIME_24H_REGEX },
    endTime: { type: String, required: true, match: TIME_24H_REGEX },
    roomNumber: { type: String, required: true, trim: true },
    department: { type: String, required: true, trim: true },
    semester: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

// Compound indexes for faster sorting, filtering, and analytics queries
timetableSchema.index({ day: 1, startTime: 1 });
timetableSchema.index({ department: 1, semester: 1 });

module.exports = { Timetable: mongoose.model('Timetable', timetableSchema), DAYS_OF_WEEK };
