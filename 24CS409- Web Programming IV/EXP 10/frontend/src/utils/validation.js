export const DAYS_OF_WEEK = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;
const TIME_24H_REGEX = /^([01]\d|2[0-3]):([0-5]\d)$/;

export const toMinutes = (timeStr) => {
  if (!TIME_24H_REGEX.test(timeStr)) return -1;
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
};

export const validateLoginForm = ({ email, password }) => {
  const errors = {};

  if (!email || !email.trim()) {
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

export const validateRegisterForm = ({
  name,
  email,
  password,
  confirmPassword,
  role,
  department,
}) => {
  const errors = {};

  if (!name || !name.trim()) {
    errors.name = 'Full name is required.';
  } else if (name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!email || !email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!password) {
    errors.password = 'Password is required.';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  if (!confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (confirmPassword !== password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  if (!role || !['admin', 'student'].includes(role)) {
    errors.role = 'Please select a valid role.';
  }

  if (!department || !department.trim()) {
    errors.department = 'Department is required.';
  }

  return errors;
};

export const validateTimetableForm = (form) => {
  const errors = {};

  if (!form.subjectCode || !form.subjectCode.trim()) {
    errors.subjectCode = 'Subject code is required (e.g., CS301).';
  } else if (form.subjectCode.trim().length < 2) {
    errors.subjectCode = 'Subject code must be at least 2 characters.';
  } else if (form.subjectCode.trim().length > 20) {
    errors.subjectCode = 'Subject code cannot exceed 20 characters.';
  }

  if (!form.subjectName || !form.subjectName.trim()) {
    errors.subjectName = 'Subject name is required.';
  } else if (form.subjectName.trim().length < 2) {
    errors.subjectName = 'Subject name must be at least 2 characters.';
  } else if (form.subjectName.trim().length > 100) {
    errors.subjectName = 'Subject name cannot exceed 100 characters.';
  }

  if (!form.facultyName || !form.facultyName.trim()) {
    errors.facultyName = 'Faculty name is required.';
  } else if (form.facultyName.trim().length < 2) {
    errors.facultyName = 'Faculty name must be at least 2 characters.';
  }

  if (!form.day || !DAYS_OF_WEEK.includes(form.day)) {
    errors.day = 'Please select a day between Monday and Saturday.';
  }

  if (!form.startTime || !form.startTime.trim()) {
    errors.startTime = 'Start time is required.';
  } else if (!TIME_24H_REGEX.test(form.startTime)) {
    errors.startTime = 'Use valid 24-hour time format (HH:MM).';
  }

  if (!form.endTime || !form.endTime.trim()) {
    errors.endTime = 'End time is required.';
  } else if (!TIME_24H_REGEX.test(form.endTime)) {
    errors.endTime = 'Use valid 24-hour time format (HH:MM).';
  } else if (
    TIME_24H_REGEX.test(form.startTime) &&
    toMinutes(form.endTime) <= toMinutes(form.startTime)
  ) {
    errors.endTime = 'End time must be later than start time.';
  }

  if (!form.roomNumber || !form.roomNumber.trim()) {
    errors.roomNumber = 'Room number is required.';
  }

  if (!form.department || !form.department.trim()) {
    errors.department = 'Department is required.';
  }

  if (!form.semester || !form.semester.trim()) {
    errors.semester = 'Semester is required.';
  }

  return errors;
};
