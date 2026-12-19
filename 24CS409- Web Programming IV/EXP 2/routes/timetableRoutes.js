const express = require('express');
const {
  Timetable,
  DAYS_OF_WEEK,
  TIME_24H_REGEX,
  toMinutes,
} = require('../models/Timetable');

const router = express.Router();

const DAY_ORDER = DAYS_OF_WEEK.reduce((acc, day, i) => {
  acc[day] = i;
  return acc;
}, {});

// READ all timetable entries (with optional day/department/semester filters)
router.get('/', async (req, res, next) => {
  try {
    const { day, department, semester } = req.query;
    const filter = {};
    if (day && DAYS_OF_WEEK.includes(day)) filter.day = day;
    if (department) filter.department = new RegExp(`^${department.trim()}$`, 'i');
    if (semester) filter.semester = new RegExp(`^${semester.trim()}$`, 'i');

    const records = await Timetable.find(filter).lean();
    records.sort((a, b) => {
      const diff = (DAY_ORDER[a.day] ?? 99) - (DAY_ORDER[b.day] ?? 99);
      return diff !== 0 ? diff : toMinutes(a.startTime) - toMinutes(b.startTime);
    });

    res.status(200).json({ success: true, count: records.length, data: records });
  } catch (err) {
    next(err);
  }
});

// READ a single timetable entry by ID
router.get('/:id', async (req, res, next) => {
  try {
    const record = await Timetable.findById(req.params.id);
    if (!record) {
      return res.status(404).json({ success: false, message: 'Timetable entry not found' });
    }
    res.status(200).json({ success: true, data: record });
  } catch (err) {
    next(err);
  }
});

// CREATE a new timetable entry
router.post('/', async (req, res, next) => {
  try {
    const {
      subjectCode,
      subjectName,
      facultyName,
      day,
      startTime,
      endTime,
      roomNumber,
      department,
      semester,
    } = req.body;

    if (
      !subjectCode ||
      !subjectName ||
      !facultyName ||
      !day ||
      !startTime ||
      !endTime ||
      !roomNumber ||
      !department ||
      !semester
    ) {
      return res.status(400).json({ success: false, message: 'All timetable fields are required' });
    }

    if (!TIME_24H_REGEX.test(startTime) || !TIME_24H_REGEX.test(endTime)) {
      return res.status(400).json({ success: false, message: 'Use HH:MM (24-hour) format' });
    }

    if (toMinutes(endTime) <= toMinutes(startTime)) {
      return res.status(400).json({ success: false, message: 'End time must be later than start time' });
    }

    const sameDayEntries = await Timetable.find({
      day,
      roomNumber: new RegExp(`^${roomNumber.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i'),
    });
    const newStart = toMinutes(startTime);
    const newEnd = toMinutes(endTime);
    const clash = sameDayEntries.find((e) => newStart < toMinutes(e.endTime) && newEnd > toMinutes(e.startTime));
    if (clash) {
      return res.status(409).json({
        success: false,
        message: `Room ${roomNumber.trim()} already booked on ${day} (${clash.startTime}-${clash.endTime})`,
      });
    }

    const created = await Timetable.create({
      subjectCode,
      subjectName,
      facultyName,
      day,
      startTime,
      endTime,
      roomNumber,
      department,
      semester,
    });

    res.status(201).json({
      success: true,
      message: 'Timetable entry created successfully',
      data: created,
    });
  } catch (err) {
    next(err);
  }
});

// UPDATE an existing timetable entry
router.put('/:id', async (req, res, next) => {
  try {
    const existing = await Timetable.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Timetable entry not found' });
    }

    const updated = await Timetable.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Timetable entry updated successfully',
      data: updated,
    });
  } catch (err) {
    next(err);
  }
});

// DELETE a timetable entry
router.delete('/:id', async (req, res, next) => {
  try {
    const existing = await Timetable.findByIdAndDelete(req.params.id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Timetable entry not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Timetable entry deleted successfully',
      data: { id: req.params.id },
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
