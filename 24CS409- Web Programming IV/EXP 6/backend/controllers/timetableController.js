const { Timetable, DAYS_OF_WEEK, TIME_24H_REGEX, toMinutes } = require('../models/Timetable');

const DAY_ORDER = DAYS_OF_WEEK.reduce((acc, day, i) => ({ ...acc, [day]: i }), {});
const escapeRegex = (v) => String(v).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const sortRecords = (records) =>
  records.sort((a, b) => {
    const d = (DAY_ORDER[a.day] ?? 99) - (DAY_ORDER[b.day] ?? 99);
    return d !== 0 ? d : toMinutes(a.startTime) - toMinutes(b.startTime);
  });

const getAllTimetables = async (req, res, next) => {
  try {
    const { day, department, semester, search } = req.query;
    const filter = {};
    if (day && DAYS_OF_WEEK.includes(day)) filter.day = day;
    if (department?.trim()) filter.department = new RegExp(`^${escapeRegex(department.trim())}$`, 'i');
    if (semester?.trim()) filter.semester = new RegExp(`^${escapeRegex(semester.trim())}$`, 'i');
    if (search?.trim()) {
      const rx = new RegExp(escapeRegex(search.trim()), 'i');
      filter.$or = [{ subjectCode: rx }, { subjectName: rx }, { facultyName: rx }, { roomNumber: rx }];
    }
    const records = sortRecords(await Timetable.find(filter).lean());
    res.status(200).json({ success: true, count: records.length, data: records });
  } catch (error) {
    next(error);
  }
};

const createTimetable = async (req, res, next) => {
  try {
    const { subjectCode, subjectName, facultyName, day, startTime, endTime, roomNumber, department, semester } = req.body;
    if (!subjectCode || !subjectName || !facultyName || !day || !startTime || !endTime || !roomNumber || !department || !semester) {
      res.status(400);
      return next(new Error('All timetable fields are required'));
    }
    if (!TIME_24H_REGEX.test(startTime) || !TIME_24H_REGEX.test(endTime) || toMinutes(endTime) <= toMinutes(startTime)) {
      res.status(400);
      return next(new Error('End time must be later than start time (HH:MM 24h)'));
    }

    const sameDay = await Timetable.find({ day, roomNumber: new RegExp(`^${escapeRegex(roomNumber.trim())}$`, 'i') });
    const conflict = sameDay.find((e) => toMinutes(startTime) < toMinutes(e.endTime) && toMinutes(endTime) > toMinutes(e.startTime));
    if (conflict) {
      res.status(409);
      return next(new Error(`Room ${roomNumber.trim()} is already booked on ${day} (${conflict.startTime}-${conflict.endTime}).`));
    }

    const created = await Timetable.create({
      subjectCode: subjectCode.trim().toUpperCase(),
      subjectName: subjectName.trim(),
      facultyName: facultyName.trim(),
      day,
      startTime,
      endTime,
      roomNumber: roomNumber.trim(),
      department: department.trim(),
      semester: semester.trim(),
      createdBy: req.user._id,
    });
    res.status(201).json({ success: true, message: 'Timetable entry added successfully', data: created });
  } catch (error) {
    next(error);
  }
};

const updateTimetable = async (req, res, next) => {
  try {
    const existing = await Timetable.findById(req.params.id);
    if (!existing) {
      res.status(404);
      return next(new Error('Timetable entry not found'));
    }
    Object.assign(existing, {
      subjectCode: (req.body.subjectCode ?? existing.subjectCode).trim().toUpperCase(),
      subjectName: (req.body.subjectName ?? existing.subjectName).trim(),
      facultyName: (req.body.facultyName ?? existing.facultyName).trim(),
      day: req.body.day ?? existing.day,
      startTime: req.body.startTime ?? existing.startTime,
      endTime: req.body.endTime ?? existing.endTime,
      roomNumber: (req.body.roomNumber ?? existing.roomNumber).trim(),
      department: (req.body.department ?? existing.department).trim(),
      semester: (req.body.semester ?? existing.semester).trim(),
    });
    const updated = await existing.save();
    res.status(200).json({ success: true, message: 'Timetable entry updated successfully', data: updated });
  } catch (error) {
    next(error);
  }
};

const deleteTimetable = async (req, res, next) => {
  try {
    const existing = await Timetable.findById(req.params.id);
    if (!existing) {
      res.status(404);
      return next(new Error('Timetable entry not found'));
    }
    await existing.deleteOne();
    res.status(200).json({ success: true, message: 'Timetable entry deleted successfully', data: { id: req.params.id } });
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllTimetables, createTimetable, updateTimetable, deleteTimetable };
