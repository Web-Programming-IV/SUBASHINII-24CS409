const express = require('express');
const { Timetable, DAYS_OF_WEEK } = require('../models/Timetable');

const router = express.Router();
const escapeRegex = (v) => String(v).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// MongoDB Aggregation Pipeline analytics
router.get('/summary', async (req, res, next) => {
  try {
    const [byDayRaw, byDepartment, facultyWorkload, totalCount] = await Promise.all([
      Timetable.aggregate([
        { $group: { _id: '$day', totalClasses: { $sum: 1 }, subjects: { $addToSet: '$subjectCode' } } },
        { $project: { _id: 0, day: '$_id', totalClasses: 1, uniqueSubjects: { $size: '$subjects' } } },
      ]),
      Timetable.aggregate([
        {
          $group: {
            _id: { $toUpper: '$department' },
            totalClasses: { $sum: 1 },
            roomsUsed: { $addToSet: '$roomNumber' },
          },
        },
        {
          $project: {
            _id: 0,
            department: '$_id',
            totalClasses: 1,
            roomCount: { $size: '$roomsUsed' },
          },
        },
        { $sort: { totalClasses: -1, department: 1 } },
      ]),
      Timetable.aggregate([
        {
          $group: {
            _id: '$facultyName',
            totalClasses: { $sum: 1 },
            daysTeaching: { $addToSet: '$day' },
            subjects: { $addToSet: '$subjectCode' },
          },
        },
        {
          $project: {
            _id: 0,
            facultyName: '$_id',
            totalClasses: 1,
            daysCount: { $size: '$daysTeaching' },
            subjects: 1,
          },
        },
        { $sort: { totalClasses: -1, facultyName: 1 } },
      ]),
      Timetable.countDocuments(),
    ]);

    const dayOrder = DAYS_OF_WEEK.reduce((acc, d, i) => ({ ...acc, [d]: i }), {});
    const byDay = byDayRaw.sort((a, b) => (dayOrder[a.day] ?? 99) - (dayOrder[b.day] ?? 99));

    res.status(200).json({
      success: true,
      totalCount,
      byDay,
      byDepartment,
      facultyWorkload,
    });
  } catch (err) {
    next(err);
  }
});

// Paginated, sorted, and filtered MongoDB query
router.get('/search', async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(20, Math.max(1, parseInt(req.query.limit, 10) || 5));
    const allowedSorts = ['day', 'startTime', 'subjectCode', 'subjectName', 'facultyName', 'createdAt'];
    const sortBy = allowedSorts.includes(req.query.sortBy) ? req.query.sortBy : 'startTime';
    const order = req.query.order === 'desc' ? -1 : 1;

    const filter = {};
    if (req.query.day && DAYS_OF_WEEK.includes(req.query.day)) {
      filter.day = req.query.day;
    }
    if (req.query.q && req.query.q.trim()) {
      const rx = new RegExp(escapeRegex(req.query.q.trim()), 'i');
      filter.$or = [{ subjectCode: rx }, { subjectName: rx }, { facultyName: rx }, { roomNumber: rx }];
    }

    const total = await Timetable.countDocuments(filter);
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const data = await Timetable.find(filter)
      .sort({ [sortBy]: order })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    res.status(200).json({
      success: true,
      page,
      limit,
      total,
      totalPages,
      data,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
