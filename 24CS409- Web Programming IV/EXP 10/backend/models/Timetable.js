const mongoose = require('mongoose');

const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const TIME_24H_REGEX = /^([01]\d|2[0-3]):([0-5]\d)$/;

const toMinutes = (timeStr) => {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
};

const timetableSchema = new mongoose.Schema(
  {
    subjectCode: {
      type: String,
      required: [true, 'Subject code is required'],
      trim: true,
      uppercase: true,
    },
    subjectName: {
      type: String,
      required: [true, 'Subject name is required'],
      trim: true,
    },
    facultyName: {
      type: String,
      required: [true, 'Faculty name is required'],
      trim: true,
    },
    day: {
      type: String,
      required: [true, 'Day of the week is required'],
      enum: {
        values: DAYS_OF_WEEK,
        message: 'Day must be between Monday and Saturday',
      },
    },
    startTime: {
      type: String,
      required: [true, 'Start time is required'],
      match: [TIME_24H_REGEX, 'Start time must be in HH:MM (24-hour) format'],
    },
    endTime: {
      type: String,
      required: [true, 'End time is required'],
      match: [TIME_24H_REGEX, 'End time must be in HH:MM (24-hour) format'],
      validate: {
        validator: function (value) {
          if (!this.startTime || !TIME_24H_REGEX.test(this.startTime) || !TIME_24H_REGEX.test(value)) {
            return true;
          }
          return toMinutes(value) > toMinutes(this.startTime);
        },
        message: 'End time must be later than start time',
      },
    },
    roomNumber: {
      type: String,
      required: [true, 'Room number is required'],
      trim: true,
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      trim: true,
    },
    semester: {
      type: String,
      required: [true, 'Semester is required'],
      trim: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

module.exports = {
  Timetable: mongoose.model('Timetable', timetableSchema),
  DAYS_OF_WEEK,
  TIME_24H_REGEX,
  toMinutes,
};
