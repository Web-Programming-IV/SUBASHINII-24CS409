export const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;
const TIME_REGEX = /^([01]\d|2[0-3]):([0-5]\d)$/;

export const toMinutes = (t) => {
  if (!TIME_REGEX.test(t)) return -1;
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};

const formatTime = (mins) =>
  `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;

export const validateLogin = ({ email, password }) => {
  const errors = {};
  if (!email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!password) {
    errors.password = 'Password is required.';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }
  return errors;
};

export const validateRegistration = (form) => {
  const errors = {};
  if (!form.name.trim()) {
    errors.name = 'Student full name is required.';
  } else if (form.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }
  if (!form.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!form.department.trim()) {
    errors.department = 'Department is required.';
  }
  if (!form.password) {
    errors.password = 'Password is required.';
  } else if (form.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }
  if (!form.confirmPassword) {
    errors.confirmPassword = 'Confirm password is required.';
  } else if (form.confirmPassword !== form.password) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  return errors;
};

export const validateTimetable = (form) => {
  const errors = {};
  if (!form.subjectCode.trim()) errors.subjectCode = 'Subject code is required.';
  if (!form.subjectName.trim()) {
    errors.subjectName = 'Subject name is required.';
  } else if (form.subjectName.trim().length < 2) {
    errors.subjectName = 'Subject name must be at least 2 characters.';
  }
  if (!form.facultyName.trim()) {
    errors.facultyName = 'Faculty name is required.';
  } else if (form.facultyName.trim().length < 2) {
    errors.facultyName = 'Faculty name must be at least 2 characters.';
  }
  if (!DAYS_OF_WEEK.includes(form.day)) errors.day = 'Select a day from Monday to Saturday.';
  if (!TIME_REGEX.test(form.startTime)) errors.startTime = 'Start time is required.';
  if (!TIME_REGEX.test(form.endTime)) {
    errors.endTime = 'End time is required.';
  } else if (TIME_REGEX.test(form.startTime) && toMinutes(form.endTime) <= toMinutes(form.startTime)) {
    errors.endTime = 'End time must be later than start time.';
  }
  if (!form.roomNumber.trim()) errors.roomNumber = 'Room number is required.';
  return errors;
};

export const findOverlappingEntries = (records, candidate) => {
  const start = toMinutes(candidate.startTime);
  const end = toMinutes(candidate.endTime);
  if (start < 0 || end <= start) return [];

  return records.filter((r) => {
    if (r.day !== candidate.day) return false;
    const rStart = toMinutes(r.startTime);
    const rEnd = toMinutes(r.endTime);
    return start < rEnd && end > rStart;
  });
};

export const recommendFreeSlots = (records, day, duration = 60) => {
  const dayRecords = records.filter((r) => r.day === day);
  const slots = [];
  for (let start = 8 * 60; start + duration <= 18 * 60; start += 60) {
    const end = start + duration;
    const overlaps = dayRecords.some((r) => start < toMinutes(r.endTime) && end > toMinutes(r.startTime));
    if (!overlaps) {
      slots.push({
        startTime: formatTime(start),
        endTime: formatTime(end),
        label: `${formatTime(start)} - ${formatTime(end)}`,
      });
    }
  }
  return slots;
};
